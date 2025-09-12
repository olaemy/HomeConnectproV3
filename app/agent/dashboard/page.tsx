import { WithRoleHint } from "@/components/with-role-hint"
import { AgentDashboardEnhanced } from "@/components/agent/agent-dashboard-enhanced"

export default function AgentDashboardPage() {
  return (
    <WithRoleHint requiredRoles={["agent"]}>
      <div className="p-6">
        <AgentDashboardEnhanced />
      </div>
    </WithRoleHint>
  )
}
