import { createCallerFactory, createTRPCRouter } from "./trpc";
import { publicRouter } from "./routers/public";
import { workspaceRouter } from "./routers/workspace";
import { controlPlaneRouter } from "./routers/controlPlane";

export const appRouter = createTRPCRouter({
  public: publicRouter,
  workspace: workspaceRouter,
  cp: controlPlaneRouter,
});

export type AppRouter = typeof appRouter;
export const createCaller = createCallerFactory(appRouter);
