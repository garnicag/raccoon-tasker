import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { TaskStats } from "@/lib/api"
import { CheckCircle, Clock, Loader, BarChart3, AlertCircle, Minus, ChevronUp } from "lucide-react"

interface StatsCardsProps {
  stats: TaskStats | null
  isLoading: boolean
}

export function StatsCards({ stats, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-24 rounded-lg" />
        ))}
      </div>
    )
  }

  if (!stats) return null

  const cards = [
    { label: "Total", value: stats.total, icon: BarChart3, color: "text-foreground" },
    { label: "Pending", value: stats.byStatus.pending, icon: Clock, color: "text-yellow-600" },
    { label: "In Progress", value: stats.byStatus["in-progress"], icon: Loader, color: "text-blue-600" },
    { label: "Completed", value: stats.byStatus.completed, icon: CheckCircle, color: "text-green-600" },
    { label: "Low", value: stats.byPriority.low, icon: Minus, color: "text-gray-500" },
    { label: "Medium", value: stats.byPriority.medium, icon: AlertCircle, color: "text-orange-500" },
    { label: "High", value: stats.byPriority.high, icon: ChevronUp, color: "text-red-500" },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <Card key={label}>
          <CardHeader className="pb-1 pt-4 px-4">
            <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <Icon className={`h-3.5 w-3.5 ${color}`} />
              {label}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
