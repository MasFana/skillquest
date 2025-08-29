"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { QuestCard } from "@/components/roadmap/quest-card"
import { RoadmapPath } from "@/components/roadmap/roadmap-path"

// Data pengguna contoh - akan diganti dengan panggilan API
const mockUser = {
  id: "user_1",
  name: "Alex",
  level: 3,
  xp: 750,
  xpToNext: 1000,
  role: {
    id: "role_1",
    name: "frontend_developer",
    title: "Frontend Developer",
    description: "Ciptakan pengalaman pengguna yang indah dan interaktif menggunakan teknologi web modern.",
    icon: "🎨",
    color: "#3B82F6",
  },
}

// Data quest contoh - akan diganti dengan panggilan API
const mockQuests = [
  {
    id: "quest_1",
    title: "Kuasi Dasar HTML & CSS",
    description:
      "Pelajari blok bangunan pengembangan web. Kuasai HTML semantik dan CSS modern termasuk Flexbox dan Grid.",
    type: "learning",
    difficulty: "beginner",
    xpReward: 100,
    timeEstimate: "1-2 minggu",
    status: "completed",
    progress: 100,
    order: 1,
    prerequisites: [],
    resources: [
      { title: "Panduan MDN HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { title: "Panduan CSS Flexbox", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
    ],
  },
  {
    id: "quest_2",
    title: "Bangun Website Interaktif Pertama Anda",
    description: "Buat website portfolio responsif menggunakan HTML, CSS, dan vanilla JavaScript.",
    type: "project",
    difficulty: "beginner",
    xpReward: 150,
    timeEstimate: "2-3 minggu",
    status: "in_progress",
    progress: 65,
    order: 2,
    prerequisites: ["quest_1"],
    resources: [
      { title: "Contoh Portfolio", url: "https://www.freecodecamp.org/news/how-to-build-a-portfolio-website/" },
    ],
  },
  {
    id: "quest_3",
    title: "Pelajari Dasar-dasar React",
    description: "Menyelami React dan pelajari komponen, state, props, dan hooks untuk membangun antarmuka pengguna yang dinamis.",
    type: "learning",
    difficulty: "intermediate",
    xpReward: 200,
    timeEstimate: "3-4 minggu",
    status: "not_started",
    progress: 0,
    order: 3,
    prerequisites: ["quest_1", "quest_2"],
    resources: [
      { title: "Dokumentasi React", url: "https://react.dev/learn" },
      { title: "Panduan React untuk Pemula", url: "https://www.freecodecamp.org/news/react-beginner-handbook/" },
    ],
  },
  {
    id: "quest_4",
    title: "Bangun Aplikasi Todo React",
    description: "Buat aplikasi todo yang berfungsi penuh dengan React, termasuk manajemen state dan penyimpanan lokal.",
    type: "project",
    difficulty: "intermediate",
    xpReward: 250,
    timeEstimate: "2-3 minggu",
    status: "locked",
    progress: 0,
    order: 4,
    prerequisites: ["quest_3"],
    resources: [],
  },
  {
    id: "quest_5",
    title: "Kuasi Pola React Tingkat Lanjut",
    description: "Pelajari konsep React tingkat lanjut seperti Context API, custom hooks, dan optimasi performa.",
    type: "learning",
    difficulty: "advanced",
    xpReward: 300,
    timeEstimate: "4-5 minggu",
    status: "locked",
    progress: 0,
    order: 5,
    prerequisites: ["quest_4"],
    resources: [],
  },
]

export default function RoadmapPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")

  const completedQuests = mockQuests.filter((q) => q.status === "completed").length
  const totalQuests = mockQuests.length
  const overallProgress = (completedQuests / totalQuests) * 100

  const filteredQuests = mockQuests.filter((quest) => {
    if (selectedDifficulty === "all") return true
    return quest.difficulty === selectedDifficulty
  })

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

  return (
    <div className="min-h-screen bg-background">
      {/* Navigasi */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-foreground">SKILLQUEST</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary">Level {mockUser.level}</Badge>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-5xl">{mockUser.role.icon}</div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Roadmap {mockUser.role.title}</h1>
              <p className="text-xl text-muted-foreground">{mockUser.role.description}</p>
            </div>
          </div>

          {/* Ringkasan Kemajuan */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Kemajuan Perjalanan Anda</span>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {completedQuests}/{totalQuests} Quest
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span>Kemajuan Keseluruhan</span>
                  <span>{Math.round(overallProgress)}%</span>
                </div>
                <Progress value={overallProgress} className="h-3" />
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-green-400">
                      {mockQuests.filter((q) => q.status === "completed").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Selesai</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-yellow-400">
                      {mockQuests.filter((q) => q.status === "in_progress").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Sedang Berlangsung</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-400">
                      {mockQuests.filter((q) => q.status === "not_started" || q.status === "locked").length}
                    </p>
                    <p className="text-sm text-muted-foreground">Akan Datang</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Konten Roadmap */}
        <Tabs defaultValue="path" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="path">Jalur Pembelajaran</TabsTrigger>
            <TabsTrigger value="quests">Semua Quest</TabsTrigger>
          </TabsList>

          {/* Jalur Pembelajaran Visual */}
          <TabsContent value="path" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Perjalanan Pembelajaran Anda</CardTitle>
                <CardDescription>Ikuti jalur untuk menguasai pengembangan frontend</CardDescription>
              </CardHeader>
              <CardContent>
                <RoadmapPath quests={mockQuests} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Daftar Quest */}
          <TabsContent value="quests" className="space-y-6">
            {/* Filter Tingkat Kesulitan */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium">Filter berdasarkan tingkat kesulitan:</span>
              <div className="flex space-x-2">
                <Button
                  variant={selectedDifficulty === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty("all")}
                  className={selectedDifficulty !== "all" ? "bg-transparent" : ""}
                >
                  Semua
                </Button>
                <Button
                  variant={selectedDifficulty === "beginner" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty("beginner")}
                  className={selectedDifficulty !== "beginner" ? "bg-transparent" : ""}
                >
                  <Badge className={getDifficultyColor("beginner")} variant="outline">
                    Pemula
                  </Badge>
                </Button>
                <Button
                  variant={selectedDifficulty === "intermediate" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty("intermediate")}
                  className={selectedDifficulty !== "intermediate" ? "bg-transparent" : ""}
                >
                  <Badge className={getDifficultyColor("intermediate")} variant="outline">
                    Menengah
                  </Badge>
                </Button>
                <Button
                  variant={selectedDifficulty === "advanced" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDifficulty("advanced")}
                  className={selectedDifficulty !== "advanced" ? "bg-transparent" : ""}
                >
                  <Badge className={getDifficultyColor("advanced")} variant="outline">
                    Lanjutan
                  </Badge>
                </Button>
              </div>
            </div>

            {/* Kartu Quest */}
            <div className="grid gap-6">
              {filteredQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}