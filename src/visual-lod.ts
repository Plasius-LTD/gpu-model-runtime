import type { ModelAssetRef, ModelLodLevel } from "@plasius/asset-contracts";
import { createModelResidencyKey, type ModelResidencyLease, type ModelResidencyManager } from "./model-residency.js";

/** Per-asset, validated visual rendition metadata; level zero is highest detail. */
export interface VisualLodTier {
  readonly level: ModelLodLevel;
  readonly longestAxisCells: number;
  readonly minPixels: number;
  readonly submittedVertices: number;
  readonly estimatedCpuBytes: number;
  readonly estimatedGpuBytes: number;
}
export interface VisualLodPlacement {
  readonly id: string;
  readonly assetRef: ModelAssetRef;
  readonly partitionId?: string;
  /** Longest visible physical pixel dimension from a native screen projection. */
  readonly pixels: number;
  readonly visible: boolean;
  readonly priority: number;
  readonly tiers: readonly VisualLodTier[];
}
export interface VisualLodSelection {readonly id: string;readonly tier: VisualLodTier;}
export interface VisualLodPlan {
  readonly selections: readonly VisualLodSelection[];
  readonly requestedVertices: number;
  readonly culled: readonly string[];
  readonly omitted: readonly string[];
}
const safe = (x:number)=>Number.isSafeInteger(x)&&x>=0;
function validate(p:VisualLodPlacement) {
  if(!p.id||!Number.isFinite(p.pixels)||p.pixels<0||!Number.isFinite(p.priority)||p.priority<0||typeof p.visible!=="boolean"
    ||p.tiers.length<1||p.tiers.length>4||p.tiers[0]!.level!==0||p.tiers[p.tiers.length-1]!.minPixels!==0)
    throw new RangeError("Invalid visual LOD placement or tiers");
  for(let i=0;i<p.tiers.length;i++){
    const t=p.tiers[i]!,prev=p.tiers[i-1];
    createModelResidencyKey(p.assetRef,t.level,p.partitionId);
    if(!safe(t.longestAxisCells)||t.longestAxisCells<1||!safe(t.submittedVertices)||t.submittedVertices<1
      ||!safe(t.estimatedCpuBytes)||!safe(t.estimatedGpuBytes)||!Number.isFinite(t.minPixels)||t.minPixels<0
      ||(prev&&(prev.level>=t.level||prev.minPixels<=t.minPixels||prev.longestAxisCells<=t.longestAxisCells||prev.submittedVertices<t.submittedVertices)))throw new RangeError("Invalid visual LOD tier ordering or cost");
  }
}
function identity(p:VisualLodPlacement) {
  return JSON.stringify([p.assetRef.assetId,p.assetRef.version,p.assetRef.kind,createModelResidencyKey(p.assetRef,0,p.partitionId)]);
}
function ranked(placements: readonly VisualLodPlacement[]){
  const ids=new Set<string>();for(const p of placements){validate(p);if(ids.has(p.id))throw new RangeError("Duplicate visual placement id");ids.add(p.id);}
  return [...placements].sort((a,b)=>b.priority-a.priority||b.pixels-a.pixels||(a.id<b.id?-1:a.id>b.id?1:0));
}
function target(p: VisualLodPlacement,previous: ModelLodLevel|undefined,band:number):number{
  const prior=p.tiers.findIndex(t=>t.level===previous);
  if(prior<0)return p.tiers.findIndex(t=>p.pixels>=t.minPixels);
  // Upgrade only above the higher threshold plus margin; downgrade only below
  // the current threshold minus margin. A large change can move several tiers.
  let i=prior;
  while(i>0&&p.pixels>=p.tiers[i-1]!.minPixels*(1+band))i--;
  while(i<p.tiers.length-1&&p.pixels<p.tiers[i]!.minPixels*(1-band))i++;
  return i;
}
/** Whole-frame visual plan using coarse-first admission, then priority upgrades. */
export function planVisualLods(placements: readonly VisualLodPlacement[],maxSubmittedVertices:number,previous:ReadonlyMap<string,ModelLodLevel>=new Map(),hysteresis=0.1):VisualLodPlan{
  if(!safe(maxSubmittedVertices)||!Number.isFinite(hysteresis)||hysteresis<0||hysteresis>=1)throw new RangeError("Invalid visual LOD frame budget or hysteresis");
  let total=0;
  const culled:string[]=[],omitted:string[]=[];
  const admitted:{p:VisualLodPlacement;index:number}[]=[];
  for(const p of ranked(placements)){
    if(!p.visible||p.pixels===0){culled.push(p.id);continue;}
    const index=p.tiers.length-1,t=p.tiers[index]!;
    if(t.submittedVertices>maxSubmittedVertices-total){omitted.push(p.id);continue;}
    admitted.push({p,index});total+=t.submittedVertices;
  }
  for(const a of admitted){
    const desired=target(a.p,previous.get(a.p.id),hysteresis);
    for(let next=desired;next<a.index;next++){
      const delta=a.p.tiers[next]!.submittedVertices-a.p.tiers[a.index]!.submittedVertices;
      if(delta<=maxSubmittedVertices-total){a.index=next;total+=delta;break;}
    }
  }
  return {selections:admitted.map(a=>({id:a.p.id,tier:a.p.tiers[a.index]!})),requestedVertices:total,culled,omitted};
}
interface Entry<Resource> {
  assetKey:string;
  previous?:ModelLodLevel;
  current?:ModelResidencyLease<Resource>;
  pending?:{key:string;controller:AbortController};
  ready?:ModelResidencyLease<Resource>;
  failed?:string;
}
export interface VisualLodDraw<Resource> extends VisualLodSelection {readonly resource:Resource;}
export interface VisualLodFrame<Resource> extends VisualLodPlan {
  readonly draws:readonly VisualLodDraw<Resource>[];
  readonly drawnVertices:number;
  readonly waiting:readonly string[];
  readonly failed:readonly string[];
  readonly frameBudgetOmitted:readonly string[];
}
/**
 * One visual lease per placement plus at most one budget-admitted transition.
 * All bytes, including the two resources during a transition, are managed by
 * the caller's existing ModelResidencyManager. Never owns physics/collision.
 * Update once per frame; do not retain returned resources beyond the frame.
 */
export class ModelVisualLodController<Resource> {
  readonly #manager:ModelResidencyManager<Resource>;
  readonly #entries=new Map<string,Entry<Resource>>();
  #disposed=false;
  constructor(manager:ModelResidencyManager<Resource>){this.#manager=manager;}
  #release(e:Entry<Resource>){e.pending?.controller.abort();e.pending=undefined;e.ready?.release();e.ready=undefined;e.current?.release();e.current=undefined;}
  update(placements:readonly VisualLodPlacement[],maxSubmittedVertices:number,hysteresis=0.1):VisualLodFrame<Resource>{
    if(this.#disposed)throw Error("Visual LOD controller disposed");
    // Validate before changing lease ownership.
    const prev=new Map<string,ModelLodLevel>();
    for(const p of placements){const e=this.#entries.get(p.id);if(e?.assetKey===identity(p)&&e.previous!==undefined)prev.set(p.id,e.previous);}
    const plan=planVisualLods(placements,maxSubmittedVertices,prev,hysteresis);
    const selected=new Set(plan.selections.map(s=>s.id)),byId=new Map(placements.map(p=>[p.id,p]));
    for(const [id,e] of this.#entries)if(!selected.has(id)){this.#release(e);this.#entries.delete(id);}
    const draws:VisualLodDraw<Resource>[]=[],waiting:string[]=[],failed:string[]=[],frameBudgetOmitted:string[]=[];
    let drawnVertices=0;
    for(const {id,tier} of plan.selections){
      const p=byId.get(id)!,assetKey=identity(p),key=createModelResidencyKey(p.assetRef,tier.level,p.partitionId);
      let existing=this.#entries.get(id);
      if(existing&&existing.assetKey!==assetKey){this.#release(existing);existing=undefined;}
      const e=existing??{assetKey};this.#entries.set(id,e);
      e.previous=tier.level;
      if(e.pending?.key!==key){e.pending?.controller.abort();e.pending=undefined;}
      if(e.ready) {
        // Publish only at a frame boundary; never retire a drawable lease in
        // the asynchronous load callback while the preceding frame uses it.
        if(e.ready.key===key){e.current?.release();e.current=e.ready;}
        else e.ready.release();
        e.ready=undefined;
      }
      if(e.failed!==key)e.failed=undefined;
      e.current?.setPriority(p.priority);
      if(e.current?.key!==key&&!e.pending&&e.failed!==key){
        const controller=new AbortController(),pending={key,controller};e.pending=pending;
        void this.#manager.acquire({assetRef:p.assetRef,lod:tier.level,partitionId:p.partitionId,priority:p.priority,
          estimatedCpuBytes:tier.estimatedCpuBytes,estimatedGpuBytes:tier.estimatedGpuBytes,signal:controller.signal}).then(lease=>{
          if(this.#entries.get(id)!==e||e.pending!==pending){lease.release();return;}
          e.pending=undefined;e.ready=lease;
        },()=>{if(this.#entries.get(id)===e&&e.pending===pending){e.pending=undefined;e.failed=key;}});
      }
      const resident=p.tiers.find(t=>t.level===e.current?.lod);
      if(e.failed===key)failed.push(id);
      else if(e.current?.key!==key)waiting.push(id);
      if(!e.current||!resident)continue;
      if(resident.submittedVertices>maxSubmittedVertices-drawnVertices){frameBudgetOmitted.push(id);continue;}
      draws.push({id,tier:resident,resource:e.current.resource});drawnVertices+=resident.submittedVertices;
    }
    return {...plan,draws,drawnVertices,waiting,failed,frameBudgetOmitted};
  }
  /** Explicit retry after a budget or transport change; avoids per-frame failure loops. */
  retryFailed(){for(const e of this.#entries.values())e.failed=undefined;}
  dispose(){if(this.#disposed)return;this.#disposed=true;for(const e of this.#entries.values())this.#release(e);this.#entries.clear();}
}
