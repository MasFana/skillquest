"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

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

interface QuestCardProps {
  quest: Quest
}

export function QuestCard({ quest }: QuestCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-400 border-green-500/40"
      case "in_progress":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      case "not_started":
        return "bg-blue-500/20 text-blue-400 border-blue-500/40"
      case "locked":
        return "bg-muted text-muted-foreground border-muted"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-500/20 text-green-400 border-green-500/40"
      case "intermediate":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      case "advanced":
        return "bg-red-500/20 text-red-400 border-red-500/40"
      default:
        return "bg-muted text-muted-foreground"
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

  const isLocked = quest.status === "locked"
  const canStart = quest.status === "not_started"
  const inProgress = quest.status === "in_progress"
  const completed = quest.status === "completed"

  return (
    <Card
      className={`${isLocked ? "opacity-60" : ""} ${completed ? "border-green-500/40" : "border-primary/20"} transition-all hover:scale-[1.02]`}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">{getTypeIcon(quest.type)}</div>
            <div>
              <CardTitle className="text-xl flex items-center space-x-2">
                <span>{quest.title}</span>
                {completed && <span className="text-green-400">✓</span>}
                {isLocked && <span className="text-muted-foreground">🔒</span>}
              </CardTitle>
              <CardDescription className="text-pretty">{quest.description}</CardDescription>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <Badge className={getStatusColor(quest.status)} variant="outline">
              {quest.status.replace("_", " ").toUpperCase()}
            </Badge>
            <Badge className={getDifficultyColor(quest.difficulty)} variant="outline">
              {quest.difficulty.toUpperCase()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        {(inProgress || completed) && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{quest.progress}%</span>
            </div>
            <Progress value={quest.progress} className="h-2" />
          </div>
        )}

        {/* Quest Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">XP Reward</p>
            <p className="font-semibold text-primary">+{quest.xpReward} XP</p>
          </div>
          <div>
            <p className="text-muted-foreground">Time Estimate</p>
            <p className="font-semibold">{quest.timeEstimate}</p>
          </div>
        </div>

        {/* Prerequisites */}
        {quest.prerequisites.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-2">Prerequisites:</p>
            <div className="flex flex-wrap gap-2">
              {quest.prerequisites.map((prereq, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  Quest {prereq.replace("quest_", "")}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Resources */}
        {quest.resources.length > 0 && (
          <div>
            <p className="text-sm text-muted-foreground mb-2">Resources:</p>
            <div className="space-y-1">
              {quest.resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline block"
                >
                  {resource.title} ↗
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          {canStart && <Button className="flex-1">Start Quest</Button>}
          {inProgress && <Button className="flex-1">Continue Quest</Button>}
          {completed && (
            <Button variant="outline" className="flex-1 bg-transparent">
              Review Quest
            </Button>
          )}
          {isLocked && (
            <Button variant="outline" disabled className="flex-1 bg-transparent">
              Locked
            </Button>
          )}
          <Link href={`/quests/${quest.id}`}>
            <Button variant="outline" size="sm" className="bg-transparent">
              Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
