import { Advocate } from "./types";
import * as z from "zod";

const AdvocateSchema = z.object({
  id: z.uuid(),
  firstName: z.string(),
  lastName: z.string(),
  city: z.string(),
  degree: z.string(),
  specialties: z.array(z.string()),
  yearsOfExperience: z.number(),
  phoneNumber: z.number(),
  createdAt: z.preprocess((val) => {
    if (val == null) return null;
    // Accept Date or ISO string
    if (val instanceof Date) return val;
    if (typeof val === "string") return new Date(val);
    return null;
  }, z.date().nullable()),
});

export async function fetchAdvocates(): Promise<Advocate[]> {
      try {
        const res = await fetch("/api/advocates");

        if (!res.ok) {
          // Try to read text/body for better error context
          const text = await res.text().catch(() => "");
          throw new Error(`Failed to fetch advocates: ${res.status} ${res.statusText} ${text}`);
        }

        const json = await res.json().catch((err) => {
          throw new Error(`Failed to parse advocates JSON: ${String(err)}`);
        });

        const data = json?.data ?? [];

        const advocatesArray = z.array(AdvocateSchema);
        const parsed = advocatesArray.safeParse(data);
        if (!parsed.success) {
          console.error("Advocates validation failed:", parsed.error);
          return [];
        }

        return parsed.data as Advocate[];
      } catch (err) {
        console.error(err);
        return [];
      }
    }