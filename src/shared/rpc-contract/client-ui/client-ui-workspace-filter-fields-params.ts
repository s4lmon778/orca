import { z } from 'zod'

export const ClientUiWorkspaceFilterFields = {
  hideDefaultBranchWorkspace: z.boolean().optional(),
  hideAutomationGeneratedWorkspaces: z.boolean().optional(),
  hideCliCreatedWorkspaces: z.boolean().optional(),
  hideDetachedHeadWorkspaces: z.boolean().optional(),
  hideWorkspacesFromOtherDevices: z.boolean().optional(),
  alwaysShowDefaultBranchWorkspace: z.boolean().optional(),
  filterRepoIds: z.array(z.string()).optional(),
  // Sidebar task groups; normalizeAgentTaskGroupsByWorkspace validates the shape on write.
  agentTaskGroupsByWorkspace: z.record(z.string(), z.unknown()).optional(),
  // Offices; normalizeOffices validates the shape on write.
  offices: z.array(z.unknown()).optional()
}
