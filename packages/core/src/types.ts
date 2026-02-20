export type AgentId = string;

export type Capability = {
  name: string;
  version?: string;
  inputs?: Record<string, string>;
  outputs?: Record<string, string>;
};

export type AgentManifest = {
  agentId: AgentId;
  displayName?: string;
  endpoints?: { api?: string; runtime?: string };
  capabilities: Capability[];
  policyHash?: string;
  manifestHash?: string;
};

export type Job = {
  jobId: string;
  capability: string;
  payload: unknown;
  constraints?: Record<string, unknown>;
};

export type Assignment = {
  jobId: string;
  agentId: AgentId;
  routeHash: string;
};
