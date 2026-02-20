import { AgentManifest, Job } from "@conwayhub/core";
import { AgentRegistry, deterministicRoute } from "@conwayhub/registry";

export class HubClient {
  constructor(private registry = new AgentRegistry()) {}

  register(manifest: AgentManifest) {
    return this.registry.register(manifest);
  }

  discover(capability: string) {
    return this.registry.findByCapability(capability);
  }

  route(job: Job) {
    return deterministicRoute(job, this.registry);
  }
}
