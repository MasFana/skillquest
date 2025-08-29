"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

interface Objective {
  id: number
  text: string
  completed: boolean
  xp: number
}

interface ProgressTrackerProps {
  objectives: Objective[]
  currentProgress: number
}

export function ProgressTracker({ objectives, currentProgress }: ProgressTrackerProps) {
  const completedCount = objectives.filter((obj) => obj.completed).length
  const totalCount = objectives.length
  const earnedXP = objectives.filter((obj) => obj.completed).reduce((sum, obj) => sum + obj.xp, 0)
  const totalXP = objectives.reduce((sum, obj) => sum + obj.xp, 0)

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg">Progress Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Quest Progress</span>
            <span>{currentProgress}%</span>
          </div>
          <Progress value={currentProgress} className="h-2" />
        </div>

        {/* Objectives Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Objectives</span>
            <span>
              {completedCount}/{totalCount}
            </span>
          </div>
          <Progress value={(completedCount / totalCount) * 100} className="h-2" />
        </div>

        {/* XP Progress */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>XP Earned</span>
            <span>
              {earnedXP}/{totalXP}
            </span>
          </div>
          <Progress value={(earnedXP / totalXP) * 100} className="h-2" />
        </div>

        {/* Recent Completions */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Recent Completions:</p>
          {objectives
            .filter((obj) => obj.completed)
            .slice(-3)
            .map((obj) => (
              <div key={obj.id} className="flex items-center justify-between text-xs">
                <span className="text-green-400">✓ Objective {obj.id}</span>
                <Badge variant="secondary" className="text-xs">
                  +{obj.xp} XP
                </Badge>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}
