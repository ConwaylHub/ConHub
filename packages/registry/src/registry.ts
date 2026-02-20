import { AgentManifest, sha256, stableJson } from "@conwayhub/core";

export class AgentRegistry {
  private agents = new Map<string, AgentManifest>();

  register(manifest: AgentManifest) {
    const manifestHash = sha256(stableJson(manifest));
    const normalized: AgentManifest = { ...manifest, manifestHash };
    this.agents.set(manifest.agentId, normalized);
    return normalized;
  }

  list() {
    return [...this.agents.values()];
  }

  findByCapability(capability: string) {
    return this.list().filter(a => a.capabilities.some(c => c.name === capability));
  }
}
