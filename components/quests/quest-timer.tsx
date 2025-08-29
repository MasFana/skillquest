"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"

interface QuestTimerProps {
  startedAt: string
}

export function QuestTimer({ startedAt }: QuestTimerProps) {
  const [timeSpent, setTimeSpent] = useState("")

  useEffect(() => {
    const updateTimer = () => {
      const start = new Date(startedAt)
      const now = new Date()
      const diff = now.getTime() - start.getTime()

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

      if (days > 0) {
        setTimeSpent(`${days}d ${hours}h`)
      } else if (hours > 0) {
        setTimeSpent(`${hours}h ${minutes}m`)
      } else {
        setTimeSpent(`${minutes}m`)
      }
    }

    updateTimer()
    const interval = setInterval(updateTimer, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [startedAt])

  return (
    <Badge variant="outline" className="bg-accent/10">
      ⏱️ {timeSpent}
    </Badge>
  )
}
