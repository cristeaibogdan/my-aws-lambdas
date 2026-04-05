import z from "zod";

export const createTicketRequestSchema = z.object({
    userEmail: z.email(),
    reason: z.string().trim().min(1),
    subReason: z.string().trim().min(1),
    description: z.string().trim().min(1).max(35_000),
    ccEmails: z.array(z.email()).max(3).optional()
});

export type CreateTicketRequest = z.infer<typeof createTicketRequestSchema>;