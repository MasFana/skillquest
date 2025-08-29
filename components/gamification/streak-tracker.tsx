import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface StreakTrackerProps {
  currentStreak: number
  longestStreak: number
  lastActivity?: string
}

export function StreakTracker({ currentStreak, longestStreak, lastActivity }: StreakTrackerProps) {
  const getStreakColor = (streak: number) => {
    if (streak >= 30) return "text-yellow-400"
    if (streak >= 14) return "text-purple-400"
    if (streak >= 7) return "text-blue-400"
    if (streak >= 3) return "text-green-400"
    return "text-muted-foreground"
  }

  const getStreakBadge = (streak: number) => {
    if (streak >= 30) return { text: "Legenda", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40" }
    if (streak >= 14) return { text: "Epik", color: "bg-purple-500/20 text-purple-400 border-purple-500/40" }
    if (streak >= 7) return { text: "Hebat", color: "bg-blue-500/20 text-blue-400 border-blue-500/40" }
    if (streak >= 3) return { text: "Bagus", color: "bg-green-500/20 text-green-400 border-green-500/40" }
    return { text: "Mulai", color: "bg-muted text-muted-foreground" }
  }

  const streakBadge = getStreakBadge(currentStreak)

  return (
    <Card className="border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <span>Streak Harian</span>
          <Badge className={streakBadge.color} variant="outline">
            {streakBadge.text}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <div className={`text-4xl font-bold mb-2 ${getStreakColor(currentStreak)}`}>{currentStreak}</div>
            <p className="text-sm text-muted-foreground">Hari berturut-turut</p>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="text-center">
              <div className="font-semibold text-accent">{longestStreak}</div>
              <div className="text-muted-foreground">Terpanjang</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-chart-4">🔥</div>
              <div className="text-muted-foreground">Streak</div>
            </div>
          </div>

          {lastActivity && (
            <p className="text-xs text-muted-foreground text-center">
              Aktivitas terakhir: {new Date(lastActivity).toLocaleDateString("id-ID")}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
