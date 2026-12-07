import { createMiddleware } from "hono/factory";

export const requireUserId = createMiddleware(async (context, next) => {
  if (!context.req.header("user-id")?.trim()) {
    return context.json({ error: "Bad Request" }, 400);
  }

  await next();
});
