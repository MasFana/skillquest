"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useParams } from "next/navigation"

// Data quest contoh - akan diganti dengan panggilan API
const mockQuest = {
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
    {
      title: "Panduan Desain Responsif",
      url: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design",
    },
  ],
  objectives: [
    { id: 1, text: "Siapkan struktur proyek dengan file HTML, CSS, dan JS", completed: true },
    { id: 2, text: "Buat menu navigasi responsif", completed: true },
    { id: 3, text: "Bangun bagian hero dengan perkenalan pribadi", completed: true },
    { id: 4, text: "Tambahkan bagian showcase proyek", completed: false },
    { id: 5, text: "Implementasikan formulir kontak dengan validasi", completed: false },
    { id: 6, text: "Tambahkan smooth scrolling dan animasi", completed: false },
    { id: 7, text: "Uji responsivitas di berbagai perangkat", completed: false },
    { id: 8, text: "Deploy ke GitHub Pages atau Netlify", completed: false },
  ],
  tips: [
    "Mulai dengan pendekatan mobile-first untuk responsivitas yang lebih baik",
    "Gunakan elemen HTML semantik untuk aksesibilitas yang lebih baik",
    "Jaga desain tetap sederhana dan fokus pada fungsionalitas terlebih dahulu",
    "Uji website Anda pada berbagai ukuran layar secara teratur",
  ],
}

export default function QuestDetailPage() {
  const params = useParams()
  const [isStarting, setIsStarting] = useState(false)

  const completedObjectives = mockQuest.objectives.filter((obj) => obj.completed).length
  const totalObjectives = mockQuest.objectives.length
  const objectiveProgress = (completedObjectives / totalObjectives) * 100

  const handleStartQuest = () => {
    console.log("Memulai quest:", mockQuest.title)
    setIsStarting(true)
    // TODO: Perbarui status quest di database
    setTimeout(() => {
      setIsStarting(false)
      // Redirect ke workspace quest atau lanjutkan progress saat ini
      window.location.href = `/quests/workspace`
    }, 1000)
  }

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
            <Link href="/roadmap">
              <Button variant="outline" size="sm">
                Kembali ke Roadmap
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header Quest */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-balance">{mockQuest.title}</h1>
              <p className="text-xl text-muted-foreground text-pretty">{mockQuest.description}</p>
            </div>
            <div className="text-6xl">🛠️</div>
          </div>

          {/* Meta Quest */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <Badge className={getStatusColor(mockQuest.status)} variant="outline">
              {mockQuest.status === "completed" ? "SELESAI" : mockQuest.status === "in_progress" ? "SEDANG BERJALAN" : "BELUM DIMULAI"}
            </Badge>
            <Badge className={getDifficultyColor(mockQuest.difficulty)} variant="outline">
              {mockQuest.difficulty === "beginner" ? "PEMULA" : mockQuest.difficulty === "intermediate" ? "MENENGAH" : "LANJUTAN"}
            </Badge>
            <Badge variant="secondary">+{mockQuest.xpReward} XP</Badge>
            <Badge variant="outline">{mockQuest.timeEstimate}</Badge>
          </div>

          {/* Progress */}
          {mockQuest.status === "in_progress" && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Progress Quest</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Progress Keseluruhan</span>
                    <span>{mockQuest.progress}%</span>
                  </div>
                  <Progress value={mockQuest.progress} className="h-3" />
                  <div className="flex justify-between text-sm">
                    <span>Objective Diselesaikan</span>
                    <span>
                      {completedObjectives}/{totalObjectives}
                    </span>
                  </div>
                  <Progress value={objectiveProgress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Konten Quest */}
        <Tabs defaultValue="objectives" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="objectives">Objectives</TabsTrigger>
            <TabsTrigger value="resources">Sumber Daya</TabsTrigger>
            <TabsTrigger value="tips">Tips</TabsTrigger>
          </TabsList>

          {/* Objectives */}
          <TabsContent value="objectives">
            <Card>
              <CardHeader>
                <CardTitle>Objective Quest</CardTitle>
                <CardDescription>Selesaikan tugas-tugas ini untuk menyelesaikan quest</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockQuest.objectives.map((objective) => (
                    <div
                      key={objective.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${objective.completed ? "bg-green-500/10 border-green-500/20" : "bg-card border-border"
                        }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${objective.completed ? "bg-green-500 border-green-500 text-white" : "border-muted-foreground"
                          }`}
                      >
                        {objective.completed && "✓"}
                      </div>
                      <span className={objective.completed ? "line-through text-muted-foreground" : ""}>
                        {objective.text}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources */}
          <TabsContent value="resources">
            <Card>
              <CardHeader>
                <CardTitle>Sumber Daya Pembelajaran</CardTitle>
                <CardDescription>Link dan materi yang membantu untuk quest ini</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockQuest.resources.map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{resource.title}</h4>
                        <p className="text-sm text-muted-foreground">{resource.url}</p>
                      </div>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Buka ↗
                        </Button>
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tips */}
          <TabsContent value="tips">
            <Card>
              <CardHeader>
                <CardTitle>Tips Ahli</CardTitle>
                <CardDescription>Saran ahli untuk membantu Anda sukses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockQuest.tips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-accent/10 rounded-lg">
                      <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center text-sm">
                        💡
                      </div>
                      <p className="text-pretty">{tip}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Tombol Aksi */}
        <div className="flex space-x-4 mt-8">
          {mockQuest.status === "not_started" && (
            <Button onClick={handleStartQuest} disabled={isStarting} className="animate-glow">
              {isStarting ? "Memulai Quest..." : "Mulai Quest"}
            </Button>
          )}
          {mockQuest.status === "in_progress" && <Button onClick={handleStartQuest} className="animate-glow">Lanjutkan Quest</Button>}
          {mockQuest.status === "completed" && (
            <Button variant="outline" className="bg-transparent">
              Tinjau Quest
            </Button>
          )}
          <Link href="/roadmap">
            <Button variant="outline" className="bg-transparent">
              Kembali ke Roadmap
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}