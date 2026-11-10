import { describe, it, expect } from "vitest";
import { scoreLead } from "@/lib/lead-scoring";

const ideal = { owner_operator: true, fleet: true, tpe331: true, overhaul_need: true, low_priority: false, engine_model: "TPE331-10", serial_number: "P12345", time_since_overhaul: "5000 hours", summary: "Fleet operator planning overhaul." };
describe("Owner lead priorities", () => {
  it("prioritizes fleet owners/operators facing overhaul", () => { expect(scoreLead(ideal, true).score).toBe(100); expect(scoreLead(ideal, true).worth_call).toBe(true); });
  it.each(["engine_model", "serial_number", "time_since_overhaul"] as const)("does not flag a call without %s", key => { expect(scoreLead({ ...ideal, [key]: null }, true).worth_call).toBe(false); });
  it("requires a clear overhaul need or timeline", () => { expect(scoreLead({ ...ideal, overhaul_need: false }, true).worth_call).toBe(false); });
  it("requires contact details", () => { expect(scoreLead(ideal, false).worth_call).toBe(false); });
  it("keeps vague, hobbyist and free-advice leads low priority", () => { const result = scoreLead({ ...ideal, low_priority: true }, true); expect(result.score).toBe(10); expect(result.worth_call).toBe(false); });
});