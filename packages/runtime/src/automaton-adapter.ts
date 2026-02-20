export type AutomatonHandle = {
  execute: (assignment: { jobId: string; agentId: string; routeHash: string }, payload: unknown) => Promise<unknown>;
};

export function bindAutomaton(): AutomatonHandle {
  // TODO: replace with real Conway Automaton bridge.
  return {
    execute: async (assignment, payload) => ({
      assignment,
      payload,
      note: "stub execution via Automaton adapter"
    })
  };
}
