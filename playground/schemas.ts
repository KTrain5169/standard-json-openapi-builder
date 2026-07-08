import z from "zod";

export const userSchema = z.array(
	z.object({
		id: z.number().int(),
		name: z.string(),
		description: z.string().optional(),
	}),
);
