import { z } from "zod";

export const chatCursorPayloadSchema = z.object({
  t: z.iso.datetime(),
  id: z.uuidv7(),
});
