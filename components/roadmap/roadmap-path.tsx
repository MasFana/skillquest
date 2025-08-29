"use client"

import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface Quest {
  id: string
  title: string
  description: string
  type: string
  difficulty: string
  xpReward: number
  timeEstimate: string
  status: string
  progress: number
  order: number
  prerequisites: string[]
  resources: Array<{ title: string; url: string }>
}

interface RoadmapPathProps {
  quests: Quest[]
}

export function RoadmapPath({ quests }: RoadmapPathProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 border-green-500"
      case "in_progress":
        return "bg-yellow-500 border-yellow-500 animate-pulse"
      case "not_started":
        return "bg-blue-500 border-blue-500"
      case "locked":
        return "bg-muted border-muted"
      default:
        return "bg-muted border-muted"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "learning":
        return "📚"
      case "project":
        return "🛠️"
      case "skill":
        return "⚡"
      case "networking":
        return "🤝"
      default:
        return "📋"
    }
  }

  return (
    <div className="relative">
      {/* Path Line */}
      <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-chart-4"></div>

      {/* Quest Nodes */}
      <div className="space-y-8">
        {quests.map((quest, index) => (
          <div key={quest.id} className="relative flex items-start space-x-6">
            {/* Node Circle */}
            <div
              className={`relative z-10 w-16 h-16 rounded-full border-4 ${getStatusColor(quest.status)} flex items-center justify-center text-2xl shadow-lg`}
            >
              {quest.status === "completed" ? "✓" : getTypeIcon(quest.type)}
            </div>

            {/* Quest Info */}
            <div className="flex-1 min-w-0">
              <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg text-balance">{quest.title}</h3>
                  <div className="flex space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {quest.difficulty}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      +{quest.xpReward} XP
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3 text-pretty">{quest.description}</p>

                {/* Progress for in-progress quests */}
                {quest.status === "in_progress" && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Progress</span>
                      <span>{quest.progress}%</span>
                    </div>
                    <Progress value={quest.progress} className="h-1.5" />
                  </div>
                )}

                {/* Time estimate */}
                <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
                  <span>Estimated time: {quest.timeEstimate}</span>
                  <span>Quest {quest.order}</span>
                </div>
              </div>
            </div>

            {/* Connection Line to Next Quest */}
            {index < quests.length - 1 && (
              <div className="absolute left-8 top-16 w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent"></div>
            )}
          </div>
        ))}
      </div>

      {/* End Badge */}
      <div className="relative flex items-center justify-center mt-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl animate-glow shadow-lg">
          🏆
        </div>
        <div className="absolute -bottom-8 text-center">
          <p className="font-bold text-primary">Frontend Master</p>
          <p className="text-xs text-muted-foreground">Complete all quests to unlock</p>
        </div>
      </div>
    </div>
  )
}
