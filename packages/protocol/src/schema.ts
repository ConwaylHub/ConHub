export type Receipt = {
  jobId: string;
  agentId: string;
  inputHash: string;
  outputHash: string;
  policyHash: string;
  manifestHash: string;
  routeHash: string;
  signature?: string;
};
