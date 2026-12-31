import { getToolsDirectoryOverviewResponseSchemas } from "@workspace/shared/schemas/tools/directory/get-tools-directory-overview";

import { apiClient } from "@/lib/api-client";

export async function getToolsDirectoryOverview() {
  const response = await apiClient
    .get("tools/directory/overview")
    .json(getToolsDirectoryOverviewResponseSchemas[200]);

  return response;
}
