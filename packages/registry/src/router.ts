import { Assignment, Job, sha256, stableJson } from "@conwayhub/core";
import { AgentRegistry } from "./registry.js";

export function deterministicRoute(job: Job, registry: AgentRegistry): Assignment {
  const candidates = registry.findByCapability(job.capability);
  if (candidates.length === 0) throw new Error(`No agent supports: ${job.capability}`);

  // Deterministic choice: lexicographically smallest manifestHash
  const chosen = [...candidates].sort((a, b) => (a.manifestHash || "").localeCompare(b.manifestHash || ""))[0];

  const routeHash = sha256(stableJson({ jobId: job.jobId, agentId: chosen.agentId, capability: job.capability }));
  return { jobId: job.jobId, agentId: chosen.agentId, routeHash };
}
