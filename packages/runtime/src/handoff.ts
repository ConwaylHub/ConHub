import { AutomatonHandle } from "./automaton-adapter.js";

export async function handoffToRuntime(runtime: AutomatonHandle, assignment: any, payload: unknown) {
  return runtime.execute(assignment, payload);
}
