import {
  createCallerFactory,
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";
import { bundlesRouter } from "~/server/api/routers/bundles";
import { industriesRouter } from "~/server/api/routers/industries";
import { ordersRouter } from "~/server/api/routers/orders";
import { taxonomyRouter } from "~/server/api/routers/taxonomy";

export const appRouter = createTRPCRouter({
  health: publicProcedure.query(() => ({ status: "ok" })),
  bundles: bundlesRouter,
  industries: industriesRouter,
  orders: ordersRouter,
  taxonomy: taxonomyRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
