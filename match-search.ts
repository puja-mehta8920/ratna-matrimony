import { z } from "zod";

export const matchSearchSchema = z.object({
  q: z.string().optional(),
  gender: z.string().optional(),
  religion: z.string().optional(),
  caste: z.string().optional(),
  maritalStatus: z.string().optional(),
  location: z.string().optional(),
  education: z.string().optional(),
  profession: z.string().optional(),
  income: z.string().optional(),
  minAge: z.number().optional(),
  maxAge: z.number().optional(),
  sort: z.string().optional(),
});
