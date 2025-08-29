"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

// Mock completion data
const mockCompletion = {
  quest: {
    id: "quest_2",
    title: "Build Your First Interactive Website",
    icon: "🛠️",
    xpReward: 150,
  },
  user: {
    previousLevel: 2,
    newLevel: 3,
    previousXP: 600,
    newXP: 750,
    xpToNext: 1000,
  },
  badges: [{ id: "badge_1", name: "First Steps", icon: "🌟", description: "Complete your first quest" }],
  nextQuest: {
    id: "quest_3",
    title: "Learn React Fundamentals",
    icon: "📚",
  },
}

export default function QuestCompletePage() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Celebration animation sequence
    setTimeout(() => setShowCelebration(true), 500)
    setTimeout(() => setShowDetails(true), 2000)
  }, [])

  const leveledUp = mockCompletion.user.newLevel > mockCompletion.user.previousLevel

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-foreground">SKILLQUEST</span>
          </Link>
          <Badge variant="secondary">Quest Complete!</Badge>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Celebration Header */}
        <div className="text-center mb-12">
          {showCelebration && (
            <div className="animate-in zoom-in-50 duration-1000">
              <div className="text-8xl mb-6 animate-bounce">{mockCompletion.quest.icon}</div>
              <h1 className="text-5xl font-bold mb-4 animate-text-glow">Quest Complete!</h1>
              <p className="text-2xl text-muted-foreground mb-6">
                You've successfully completed "{mockCompletion.quest.title}"
              </p>

              {/* XP Reward */}
              <div className="inline-flex items-center space-x-2 bg-primary/20 px-6 py-3 rounded-full">
                <span className="text-3xl">⭐</span>
                <span className="text-2xl font-bold text-primary">+{mockCompletion.quest.xpReward} XP</span>
              </div>
            </div>
          )}
        </div>

        {/* Rewards and Progress */}
        {showDetails && (
          <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-5 duration-700">
            {/* Level Progress */}
            <Card className="border-primary/20 animate-glow">
              <CardHeader>
                <CardTitle className="text-2xl text-center">{leveledUp ? "🎉 Level Up!" : "Progress Update"}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  {leveledUp ? (
                    <div>
                      <p className="text-lg text-muted-foreground mb-4">Congratulations! You've reached a new level!</p>
                      <div className="flex items-center justify-center space-x-4 text-3xl font-bold">
                        <span>Level {mockCompletion.user.previousLevel}</span>
                        <span className="text-primary">→</span>
                        <span className="text-primary animate-pulse">Level {mockCompletion.user.newLevel}</span>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-lg text-muted-foreground mb-4">Current Level Progress</p>
                      <div className="text-3xl font-bold text-primary mb-2">Level {mockCompletion.user.newLevel}</div>
                    </div>
                  )}

                  <div className="max-w-md mx-auto">
                    <div className="flex justify-between text-sm mb-2">
                      <span>{mockCompletion.user.newXP} XP</span>
                      <span>{mockCompletion.user.xpToNext} XP</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div
                        className="bg-primary h-3 rounded-full transition-all duration-1000 animate-glow"
                        style={{ width: `${(mockCompletion.user.newXP / mockCompletion.user.xpToNext) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Badges Earned */}
            {mockCompletion.badges.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">New Badges Earned!</CardTitle>
                  <CardDescription>You've unlocked new achievements</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {mockCompletion.badges.map((badge) => (
                      <div key={badge.id} className="flex items-center space-x-4 p-4 bg-accent/10 rounded-lg">
                        <div className="text-3xl animate-bounce">{badge.icon}</div>
                        <div>
                          <h3 className="font-semibold">{badge.name}</h3>
                          <p className="text-sm text-muted-foreground">{badge.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Next Steps */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Continue Your Journey</CardTitle>
                  <CardDescription>Ready for the next challenge?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="text-2xl">{mockCompletion.nextQuest.icon}</div>
                    <div>
                      <p className="font-medium">{mockCompletion.nextQuest.title}</p>
                      <p className="text-sm text-muted-foreground">Next recommended quest</p>
                    </div>
                  </div>
                  <Link href={`/quests/${mockCompletion.nextQuest.id}`}>
                    <Button className="w-full animate-glow">Start Next Quest</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Explore More</CardTitle>
                  <CardDescription>Check out your progress and options</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/roadmap">
                    <Button variant="outline" className="w-full bg-transparent">
                      View Roadmap
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button variant="outline" className="w-full bg-transparent">
                      Go to Dashboard
                    </Button>
                  </Link>
                  <Link href="/profile">
                    <Button variant="outline" className="w-full bg-transparent">
                      View Profile
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Share Achievement */}
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle>Share Your Achievement</CardTitle>
                <CardDescription>Let others know about your progress!</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-3">
                  <Button variant="outline" className="bg-transparent">
                    Share on Twitter
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    Share on LinkedIn
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    Copy Link
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
