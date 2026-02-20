import { sha256, stableJson } from "@conwayhub/core";
import type { Receipt } from "./schema.js";

export function receiptHash(r: Omit<Receipt, "signature">) {
  return sha256(stableJson(r));
}
