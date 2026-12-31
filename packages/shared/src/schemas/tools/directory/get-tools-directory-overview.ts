import { z } from "zod";

import { defaultResponse } from "@/schemas/default-response.js";
import { objectIdSchema } from "@/schemas/object-id.js";
import { slugSchema } from "@/schemas/slug.js";

export const overviewToolSchema = z.object({
  _id: objectIdSchema,
  categories: z.array(z.string()),
  name: z.string(),
  officialUrl: z.url(),
  shortDescription: z.string(),
  slug: slugSchema,
  stats: z.object({
    downvotes: z.int(),
    upvotes: z.int(),
  }),
});

export type OverviewTool = z.infer<typeof overviewToolSchema>;

export const getToolsDirectoryOverviewResponseSchemas = {
  200: z.object({
    data: z.object({
      tools: z.array(overviewToolSchema),
    }),
    message: z.string(),
    success: z.boolean(),
  }),
  default: defaultResponse,
};
