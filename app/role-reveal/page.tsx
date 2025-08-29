"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

// Mock role data - will be replaced with API call
const mockRole = {
  id: "role_1",
  name: "frontend_developer",
  title: "Frontend Developer",
  description:
    "Craft beautiful, interactive user experiences using modern web technologies. Master HTML, CSS, JavaScript, and popular frameworks like React or Vue.js.",
  icon: "🎨",
  color: "#3B82F6",
  matchPercentage: 87,
  keySkills: ["HTML/CSS", "JavaScript", "React", "UI/UX Design", "Responsive Design"],
  careerPath: [
    "Junior Frontend Developer",
    "Frontend Developer",
    "Senior Frontend Developer",
    "Lead Frontend Developer",
    "Frontend Architect",
  ],
  averageSalary: "$75,000 - $120,000",
  jobGrowth: "+13% (2022-2032)",
}

export default function RoleRevealPage() {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Dramatic reveal animation
    const timer = setTimeout(() => {
      setIsRevealed(true)
      setTimeout(() => setShowDetails(true), 1000)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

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
          <Badge variant="secondary">Quest Complete</Badge>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Reveal Animation */}
        {!isRevealed && (
          <div className="text-center py-20">
            <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold mb-2">Analyzing Your Responses...</h2>
            <p className="text-muted-foreground">Discovering your perfect tech career match</p>
          </div>
        )}

        {/* Role Reveal */}
        {isRevealed && (
          <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-5 duration-1000">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">Your Quest Reveals...</h1>
              <div className="text-8xl mb-6 animate-float">{mockRole.icon}</div>
              <h2 className="text-4xl font-bold text-primary mb-2 animate-text-glow">{mockRole.title}</h2>
              <div className="flex items-center justify-center space-x-4 mb-6">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {mockRole.matchPercentage}% Match
                </Badge>
                <Progress value={mockRole.matchPercentage} className="w-32 h-3" />
              </div>
            </div>

            {/* Role Description */}
            <Card className="border-primary/20 animate-glow">
              <CardHeader>
                <CardTitle className="text-2xl">Your Calling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-pretty">{mockRole.description}</p>
              </CardContent>
            </Card>

            {/* Details */}
            {showDetails && (
              <div className="grid md:grid-cols-2 gap-6 animate-in fade-in-0 slide-in-from-bottom-3 duration-700">
                {/* Key Skills */}
                <Card>
                  <CardHeader>
                    <CardTitle>Key Skills to Master</CardTitle>
                    <CardDescription>Essential technologies and concepts for this role</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {mockRole.keySkills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="bg-primary/10">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Career Path */}
                <Card>
                  <CardHeader>
                    <CardTitle>Career Progression</CardTitle>
                    <CardDescription>Typical advancement path in this field</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockRole.careerPath.map((level, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className={index === 0 ? "font-semibold text-primary" : ""}>{level}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Market Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Market Outlook</CardTitle>
                    <CardDescription>Salary and growth projections</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Average Salary</p>
                      <p className="text-lg font-semibold text-chart-4">{mockRole.averageSalary}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Job Growth</p>
                      <p className="text-lg font-semibold text-chart-4">{mockRole.jobGrowth}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Next Steps */}
                <Card className="border-accent/20">
                  <CardHeader>
                    <CardTitle>Ready to Begin?</CardTitle>
                    <CardDescription>Start your learning journey with personalized quests</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/roadmap">
                      <Button className="w-full animate-glow">View My Roadmap</Button>
                    </Link>
                    <Link href="/dashboard">
                      <Button variant="outline" className="w-full bg-transparent">
                        Go to Dashboard
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
