import { createHash } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { leadInputSchema } from "~/server/leads/validation";

export const leadRouter = createTRPCRouter({
    create: publicProcedure
        .input(leadInputSchema)
        .mutation(async ({ ctx, input }) => {
            const duplicateCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
            const subjectHash = createHash("sha256")
                .update(input.contact.toLowerCase())
                .digest("hex");

            return ctx.db.$transaction(async (tx) => {
                await tx.$queryRaw`
                    SELECT pg_advisory_xact_lock(hashtextextended(${input.contact}, 0))
                `;
                const duplicate = await tx.lead.findFirst({
                    where: {
                        contact: input.contact,
                        createdAt: { gte: duplicateCutoff },
                    },
                    select: { id: true },
                });
                if (duplicate) {
                    throw new TRPCError({
                        code: "CONFLICT",
                        message: "Заявка с такими контактными данными уже отправлена за последние 24 часа",
                    });
                }

                const lead = await tx.lead.create({
                    data: {
                        name: input.name,
                        contact: input.contact,
                        serviceSlug: input.serviceSlug ?? null,
                        message: input.message ?? null,
                    },
                });

                await tx.consentLog.create({
                    data: {
                        subject: subjectHash,
                        purpose: "lead-contact",
                        documentVersion: process.env.CONSENT_DOCUMENT_VERSION ?? "1",
                    },
                });

                await tx.leadOutbox.create({
                    data: {
                        leadId: lead.id,
                        payloadJson: {
                            leadId: lead.id,
                            name: lead.name,
                            contact: lead.contact,
                            serviceSlug: lead.serviceSlug,
                            message: lead.message,
                        },
                    },
                });

                return lead;
            });
        }),
});
