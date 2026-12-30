import { MODEL_RESOLUTION_CONTRACT_VERSION, type ModelAssetRef } from "@plasius/asset-contracts";
import { describe, expect, it } from "vitest";
import { ModelVisualLodController, ModelResidencyManager, planVisualLods, type VisualLodPlacement } from "../src/index.js";
const assetRef: ModelAssetRef = {contractVersion:MODEL_RESOLUTION_CONTRACT_VERSION,assetId:"cube",version:"1.0.0",kind:"leaf",contentHash:"a".repeat(64),runtimeManifestUri:"mcp://models/catalog/cube/versions/1.0.0/manifest"};
const tiers = [
  {level:0 as const,longestAxisCells:48,minPixels:200,submittedVertices:60,estimatedCpuBytes:40,estimatedGpuBytes:40},
  {level:1 as const,longestAxisCells:32,minPixels:80,submittedVertices:30,estimatedCpuBytes:20,estimatedGpuBytes:20},
  {level:2 as const,longestAxisCells:16,minPixels:0,submittedVertices:10,estimatedCpuBytes:10,estimatedGpuBytes:10},
];
const object=(id:string,pixels:number,priority=0,visible=true):VisualLodPlacement=>({id,assetRef,pixels,priority,visible,tiers});
describe("screen-space LOD policy",()=>{
  it("plans all visible coarse models first, then prioritizes upgrades within the hard submitted-vertex cap",()=>{
    const placements=[object("near",260,1),object("large-distant",300),object("small",20),object("culled",900,99,false)];
    const result=planVisualLods(placements,100);
    expect(result.selections.map(s=>[s.id,s.tier.level])).toEqual([["near",0],["large-distant",1],["small",2]]);
    expect(result.requestedVertices).toBe(100);
    expect(result.culled).toEqual(["culled"]);
    expect(planVisualLods(placements,15).omitted).toEqual(["large-distant","small"]);
    expect(planVisualLods([object("z",200),object("a",200)],10).selections[0]!.id).toBe("a");
  });
  it("retains tiers through a hysteresis band and rejects malformed tiers before planning",()=>{
    expect(planVisualLods([object("n",205)],100,new Map([["n",1]])).selections[0]!.tier.level).toBe(1);
    expect(planVisualLods([object("n",230)],100,new Map([["n",1]])).selections[0]!.tier.level).toBe(0);
    expect(planVisualLods([object("n",185)],100,new Map([["n",0]])).selections[0]!.tier.level).toBe(0);
    expect(planVisualLods([object("n",170)],100,new Map([["n",0]])).selections[0]!.tier.level).toBe(1);
    expect(()=>planVisualLods([{...object("n",100),tiers:[tiers[0]!,tiers[2]!,tiers[1]!]}],100)).toThrow();
    expect(()=>planVisualLods([object("n",100),object("n",200)],100)).toThrow();
    expect(()=>planVisualLods([object("n",NaN)],100)).toThrow();
  });
  it("holds the actual resident only until budgeted successor ready and cancels obsolete work",async()=>{
    const pending: Array<()=>void>=[];
    const manager=new ModelResidencyManager<string>({budget:{maxCpuBytes:50,maxGpuBytes:50,maxInFlightLoads:1},load:async req=>{
      await new Promise<void>((yes)=>pending.push(yes));
      return {resource:String(req.lod),contentHash:req.assetRef.contentHash,cpuBytes:tiers[req.lod]!.estimatedCpuBytes,gpuBytes:tiers[req.lod]!.estimatedGpuBytes,dispose:()=>{}};
    }});
    const ctrl=new ModelVisualLodController(manager);
    const settle=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
    expect(ctrl.update([object("n",10)],100).draws).toEqual([]);
    await settle();pending.shift()!();await settle();
    expect(ctrl.update([object("n",10)],100).draws.map(x=>x.resource)).toEqual(["2"]);
    expect(ctrl.update([object("n",400)],100).draws.map(x=>x.resource)).toEqual(["2"]);
    await settle();
    expect(manager.snapshot().cpuBytes+manager.snapshot().reservedCpuBytes).toBeLessThanOrEqual(50);
    pending.shift()!();await settle();
    expect(ctrl.update([object("n",400)],100).draws.map(x=>x.resource)).toEqual(["0"]);
    ctrl.update([object("n",10)],100);await settle();
    ctrl.update([],100);
    await settle();for(const finish of pending)finish();await settle();
    expect(manager.snapshot().referenceCount).toBe(0);
    expect(ctrl.update([],100).draws).toEqual([]);
    ctrl.dispose();ctrl.dispose();
    expect(()=>ctrl.update([],100)).toThrow(/disposed/u);
  });
  it("retains a drawable old resource on an over-budget transition, avoids repeated failure and releases wrong identity",async()=>{
    const manager=new ModelResidencyManager<string>({budget:{maxCpuBytes:40,maxGpuBytes:40,maxInFlightLoads:1},load:async req=>({resource:req.assetRef.assetId+":"+req.lod,contentHash:req.assetRef.contentHash,cpuBytes:tiers[req.lod]!.estimatedCpuBytes,gpuBytes:tiers[req.lod]!.estimatedGpuBytes,dispose:()=>{}})});
    const ctrl=new ModelVisualLodController(manager);
    const settle=async()=>{for(let i=0;i<20;i++)await Promise.resolve();};
    ctrl.update([object("n",10)],100);await settle();
    expect(ctrl.update([object("n",10)],100).draws[0]!.resource).toBe("cube:2");
    ctrl.update([object("n",400)],100);await settle();
    const attempts=manager.snapshot().acquireCount;
    const failed=ctrl.update([object("n",400)],100);
    expect(failed.draws[0]!.resource).toBe("cube:2");
    expect(failed.failed).toEqual(["n"]);
    expect(failed.waiting).toEqual([]);
    expect(manager.snapshot().acquireCount).toBe(attempts);
    expect(manager.snapshot().cpuBytes+manager.snapshot().reservedCpuBytes).toBeLessThanOrEqual(40);
    ctrl.retryFailed();ctrl.update([object("n",400)],100);await settle();
    expect(manager.snapshot().acquireCount).toBeGreaterThan(attempts);
    const replaced={...object("n",10),assetRef:{...assetRef,assetId:"other",contentHash:"b".repeat(64)}};
    expect(ctrl.update([replaced],100).draws).toEqual([]);
    await settle();expect(ctrl.update([replaced],100).draws[0]!.resource).toBe("other:2");
    ctrl.dispose();await manager.shutdown();
  });
});
