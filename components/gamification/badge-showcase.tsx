import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface BadgeData {
  id: string
  name: string
  description: string
  icon: string
  rarity: "common" | "rare" | "epic" | "legendary"
  unlocked: boolean
  progress?: number
  maxProgress?: number
  unlockedAt?: string
}

interface BadgeShowcaseProps {
  badges: BadgeData[]
  title?: string
  showProgress?: boolean
}

export function BadgeShowcase({ badges, title = "Pencapaian", showProgress = true }: BadgeShowcaseProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-500/20 text-gray-400 border-gray-500/40"
      case "rare":
        return "bg-blue-500/20 text-blue-400 border-blue-500/40"
      case "epic":
        return "bg-purple-500/20 text-purple-400 border-purple-500/40"
      case "legendary":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const unlockedBadges = badges.filter((b) => b.unlocked).length
  const totalBadges = badges.length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{title}</span>
          <Badge variant="secondary" className="text-sm">
            {unlockedBadges}/{totalBadges}
          </Badge>
        </CardTitle>
        {showProgress && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Kemajuan Pencapaian</span>
              <span>{Math.round((unlockedBadges / totalBadges) * 100)}%</span>
            </div>
            <Progress value={(unlockedBadges / totalBadges) * 100} className="h-2" />
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`relative p-4 rounded-lg border transition-all hover:scale-105 ${
                badge.unlocked
                  ? "bg-card border-primary/20 hover:border-primary/40"
                  : "bg-muted/20 border-muted/40 opacity-60"
              }`}
            >
              <div className="text-center space-y-2">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <h3 className="font-semibold text-sm">{badge.name}</h3>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
                <Badge className={getRarityColor(badge.rarity)} variant="outline" size="sm">
                  {badge.rarity.charAt(0).toUpperCase() + badge.rarity.slice(1)}
                </Badge>

                {badge.progress !== undefined && badge.maxProgress && !badge.unlocked && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>{badge.progress}</span>
                      <span>{badge.maxProgress}</span>
                    </div>
                    <Progress value={(badge.progress / badge.maxProgress) * 100} className="h-1" />
                  </div>
                )}

                {badge.unlocked && badge.unlockedAt && (
                  <p className="text-xs text-primary">
                    Dibuka: {new Date(badge.unlockedAt).toLocaleDateString("id-ID")}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
