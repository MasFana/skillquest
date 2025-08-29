"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { QuestTimer } from "@/components/quests/quest-timer"
import { ProgressTracker } from "@/components/quests/progress-tracker"

// Mock active quest data
const mockActiveQuest = {
  id: "quest_2",
  title: "Build Your First Interactive Website",
  description: "Create a responsive portfolio website using HTML, CSS, and vanilla JavaScript.",
  type: "project",
  difficulty: "beginner",
  xpReward: 150,
  timeEstimate: "2-3 weeks",
  status: "in_progress",
  progress: 65,
  startedAt: "2024-01-15T10:00:00Z",
  objectives: [
    { id: 1, text: "Set up project structure with HTML, CSS, and JS files", completed: true, xp: 15 },
    { id: 2, text: "Create responsive navigation menu", completed: true, xp: 20 },
    { id: 3, text: "Build hero section with personal introduction", completed: true, xp: 20 },
    { id: 4, text: "Add projects showcase section", completed: false, xp: 25 },
    { id: 5, text: "Implement contact form with validation", completed: false, xp: 30 },
    { id: 6, text: "Add smooth scrolling and animations", completed: false, xp: 20 },
    { id: 7, text: "Test responsiveness across devices", completed: false, xp: 10 },
    { id: 8, text: "Deploy to GitHub Pages or Netlify", completed: false, xp: 10 },
  ],
  activities: [
    {
      id: "activity_1",
      title: "Project Setup Checklist",
      type: "checklist",
      description: "Complete these setup tasks to begin your project",
      completed: true,
    },
    {
      id: "activity_2",
      title: "Code Your Navigation",
      type: "coding",
      description: "Write HTML and CSS for a responsive navigation menu",
      completed: true,
    },
    {
      id: "activity_3",
      title: "Design Your Hero Section",
      type: "design",
      description: "Create an engaging hero section with your personal brand",
      completed: false,
    },
  ],
}

export default function QuestWorkspacePage() {
  const [selectedObjective, setSelectedObjective] = useState<number | null>(null)
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const completedObjectives = mockActiveQuest.objectives.filter((obj) => obj.completed).length
  const totalObjectives = mockActiveQuest.objectives.length
  const earnedXP = mockActiveQuest.objectives.filter((obj) => obj.completed).reduce((sum, obj) => sum + obj.xp, 0)
  const totalXP = mockActiveQuest.objectives.reduce((sum, obj) => sum + obj.xp, 0)

  const handleObjectiveToggle = async (objectiveId: number, completed: boolean) => {
    setIsSubmitting(true)

    // TODO: Update objective status in database
    console.log("[v0] Updating objective:", { objectiveId, completed })

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      // Update local state or refetch data
    }, 500)
  }

  const handleCompleteQuest = async () => {
    setIsSubmitting(true)

    // TODO: Complete quest and award XP
    console.log("[v0] Completing quest:", mockActiveQuest.id)

    setTimeout(() => {
      setIsSubmitting(false)
      // Redirect to completion celebration
      window.location.href = "/quests/complete"
    }, 1000)
  }

  const allObjectivesComplete = mockActiveQuest.objectives.every((obj) => obj.completed)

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
          <div className="flex items-center space-x-4">
            <QuestTimer startedAt={mockActiveQuest.startedAt} />
            <Link href="/roadmap">
              <Button variant="outline" size="sm">
                Back to Roadmap
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Quest Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-balance">{mockActiveQuest.title}</h1>
              <p className="text-xl text-muted-foreground text-pretty">{mockActiveQuest.description}</p>
            </div>
            <div className="text-6xl animate-float">🛠️</div>
          </div>

          {/* Progress Overview */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Quest Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">{mockActiveQuest.progress}%</div>
                <Progress value={mockActiveQuest.progress} className="h-2 mb-2" />
                <p className="text-sm text-muted-foreground">
                  {completedObjectives}/{totalObjectives} objectives complete
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">XP Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent mb-2">
                  {earnedXP}/{totalXP}
                </div>
                <Progress value={(earnedXP / totalXP) * 100} className="h-2 mb-2" />
                <p className="text-sm text-muted-foreground">Experience points earned</p>
              </CardContent>
            </Card>

            <Card className="border-chart-4/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Reward</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-4 mb-2">+{mockActiveQuest.xpReward}</div>
                <p className="text-sm text-muted-foreground">XP upon completion</p>
                {allObjectivesComplete && (
                  <Button onClick={handleCompleteQuest} disabled={isSubmitting} className="w-full mt-3 animate-glow">
                    {isSubmitting ? "Completing..." : "Complete Quest!"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quest Workspace */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="objectives" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="objectives">Objectives</TabsTrigger>
                <TabsTrigger value="activities">Activities</TabsTrigger>
                <TabsTrigger value="resources">Resources</TabsTrigger>
              </TabsList>

              {/* Objectives */}
              <TabsContent value="objectives">
                <Card>
                  <CardHeader>
                    <CardTitle>Quest Objectives</CardTitle>
                    <CardDescription>Track your progress through each objective</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockActiveQuest.objectives.map((objective) => (
                        <div
                          key={objective.id}
                          className={`flex items-start space-x-4 p-4 rounded-lg border transition-all ${
                            objective.completed
                              ? "bg-green-500/10 border-green-500/20"
                              : "bg-card border-border hover:border-primary/40"
                          }`}
                        >
                          <Checkbox
                            checked={objective.completed}
                            onCheckedChange={(checked) => handleObjectiveToggle(objective.id, checked as boolean)}
                            disabled={isSubmitting}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <p className={objective.completed ? "line-through text-muted-foreground" : ""}>
                              {objective.text}
                            </p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge variant="secondary" className="text-xs">
                                +{objective.xp} XP
                              </Badge>
                              {objective.completed && (
                                <Badge variant="outline" className="text-xs bg-green-500/10 text-green-400">
                                  Completed ✓
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activities */}
              <TabsContent value="activities">
                <div className="space-y-4">
                  {mockActiveQuest.activities.map((activity) => (
                    <Card
                      key={activity.id}
                      className={activity.completed ? "border-green-500/40" : "border-primary/20"}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{activity.title}</CardTitle>
                          <Badge variant={activity.completed ? "default" : "outline"}>
                            {activity.completed ? "Completed" : "In Progress"}
                          </Badge>
                        </div>
                        <CardDescription>{activity.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {activity.type === "coding" && (
                          <div className="space-y-4">
                            <Label htmlFor="code-input">Your Code:</Label>
                            <Textarea
                              id="code-input"
                              placeholder="Paste your HTML/CSS code here..."
                              className="font-mono text-sm"
                              rows={8}
                            />
                            <Button variant="outline" className="bg-transparent">
                              Submit Code
                            </Button>
                          </div>
                        )}
                        {activity.type === "design" && (
                          <div className="space-y-4">
                            <Label htmlFor="design-url">Design URL or Screenshot:</Label>
                            <Input id="design-url" placeholder="https://your-website.com or upload screenshot" />
                            <Button variant="outline" className="bg-transparent">
                              Submit Design
                            </Button>
                          </div>
                        )}
                        {activity.completed && (
                          <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                            <p className="text-sm text-green-400">✓ Activity completed successfully!</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Resources */}
              <TabsContent value="resources">
                <Card>
                  <CardHeader>
                    <CardTitle>Learning Resources</CardTitle>
                    <CardDescription>Helpful materials for this quest</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Portfolio Examples</h4>
                          <p className="text-sm text-muted-foreground">Inspiration and best practices</p>
                        </div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Open ↗
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Responsive Design Guide</h4>
                          <p className="text-sm text-muted-foreground">MDN documentation</p>
                        </div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Open ↗
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Tracker */}
            <ProgressTracker objectives={mockActiveQuest.objectives} currentProgress={mockActiveQuest.progress} />

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quest Notes</CardTitle>
                <CardDescription>Keep track of your thoughts and progress</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Write your notes, ideas, or questions here..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={6}
                />
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  Save Notes
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full bg-transparent">
                  Ask for Help
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Share Progress
                </Button>
                <Link href="/roadmap">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Roadmap
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
