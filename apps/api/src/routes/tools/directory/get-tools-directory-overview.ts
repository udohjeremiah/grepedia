import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

import { getToolsDirectoryOverviewResponseSchemas } from "@workspace/shared/schemas/tools/directory/get-tools-directory-overview";

import { serializeMongoTypes } from "@/utils/serialize-mongo-types.js";

const getToolsDirectoryOverview: FastifyPluginAsyncZod = async (fastify) => {
  fastify.route({
    handler: async function (_request, reply) {
      const tools = await fastify.db.tools
        .aggregate<{
          _id: string;
          categories: string[];
          name: string;
          officialUrl: string;
          shortDescription: string;
          slug: string;
          stats: { downvotes: number; upvotes: number };
        }>([
          { $match: { status: "published" } },
          { $sort: { name: 1 } },
          {
            $project: {
              _id: 1,
              categories: 1,
              name: 1,
              officialUrl: 1,
              shortDescription: 1,
              slug: 1,
              stats: 1,
            },
          },
        ])
        .toArray();

      return reply.code(200).send({
        data: { tools: serializeMongoTypes(tools) },
        message: "Tools directory overview retrieved successfully",
        success: true,
      });
    },
    method: "GET",
    schema: {
      response: getToolsDirectoryOverviewResponseSchemas,
      tags: ["Tools"],
    },
    url: "/overview",
  });
};

export default getToolsDirectoryOverview;
