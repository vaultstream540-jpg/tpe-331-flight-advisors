import { z } from "zod";

export const leadFactsSchema = z.object({
  owner_operator: z.boolean(), fleet: z.boolean(), tpe331: z.boolean(), overhaul_need: z.boolean(),
  low_priority: z.boolean(), engine_model: z.string().nullable(), serial_number: z.string().nullable(),
  time_since_overhaul: z.string().nullable(), summary: z.string().min(1).max(600),
});
export function scoreLead(facts: z.infer<typeof leadFactsSchema>, contact: boolean) {
  const missing = [!facts.engine_model && "Engine model", !facts.serial_number && "Engine serial number", !facts.time_since_overhaul && "Time since overhaul", !facts.overhaul_need && "Overhaul need or timeline", !contact && "Contact details"].filter((v): v is string => !!v);
  const eligible = facts.owner_operator && facts.tpe331 && !facts.low_priority;
  const score = facts.low_priority ? 10 : (facts.owner_operator ? 20 : 0) + (facts.tpe331 ? 20 : 0) + (facts.fleet ? 10 : 0) + (facts.overhaul_need ? 20 : 0) + (facts.engine_model ? 5 : 0) + (facts.serial_number ? 5 : 0) + (facts.time_since_overhaul ? 10 : 0) + (contact ? 10 : 0);
  return { score, worth_call: eligible && missing.length === 0, missing_details: missing, summary: facts.summary };
}