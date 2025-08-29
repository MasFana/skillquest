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

// Data quest aktif contoh
const mockActiveQuest = {
  id: "quest_2",
  title: "Bangun Website Interaktif Pertama Anda",
  description: "Buat website portfolio responsif menggunakan HTML, CSS, dan vanilla JavaScript.",
  type: "project",
  difficulty: "beginner",
  xpReward: 150,
  timeEstimate: "2-3 minggu",
  status: "in_progress",
  progress: 65,
  startedAt: "2024-01-15T10:00:00Z",
  objectives: [
    { id: 1, text: "Siapkan struktur proyek dengan file HTML, CSS, dan JS", completed: true, xp: 15 },
    { id: 2, text: "Buat menu navigasi responsif", completed: true, xp: 20 },
    { id: 3, text: "Bangun bagian hero dengan perkenalan pribadi", completed: true, xp: 20 },
    { id: 4, text: "Tambahkan bagian showcase proyek", completed: false, xp: 25 },
    { id: 5, text: "Implementasikan formulir kontak dengan validasi", completed: false, xp: 30 },
    { id: 6, text: "Tambahkan smooth scrolling dan animasi", completed: false, xp: 20 },
    { id: 7, text: "Uji responsivitas di berbagai perangkat", completed: false, xp: 10 },
    { id: 8, text: "Deploy ke GitHub Pages atau Netlify", completed: false, xp: 10 },
  ],
  activities: [
    {
      id: "activity_1",
      title: "Daftar Periksa Setup Proyek",
      type: "checklist",
      description: "Lengkapi tugas setup ini untuk memulai proyek Anda",
      completed: true,
    },
    {
      id: "activity_2",
      title: "Kode Navigasi Anda",
      type: "coding",
      description: "Tulis HTML dan CSS untuk menu navigasi responsif",
      completed: true,
    },
    {
      id: "activity_3",
      title: "Desain Bagian Hero Anda",
      type: "design",
      description: "Buat bagian hero yang menarik dengan brand pribadi Anda",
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

    // TODO: Perbarui status objective di database
    console.log("[v0] Memperbarui objective:", { objectiveId, completed })

    // Simulasi panggilan API
    setTimeout(() => {
      setIsSubmitting(false)
      // Perbarui state lokal atau refetch data
    }, 500)
  }

  const handleCompleteQuest = async () => {
    setIsSubmitting(true)

    // TODO: Selesaikan quest dan berikan XP
    console.log("[v0] Menyelesaikan quest:", mockActiveQuest.id)

    setTimeout(() => {
      setIsSubmitting(false)
      // Redirect ke halaman perayaan penyelesaian
      window.location.href = "/quests/complete"
    }, 1000)
  }

  const allObjectivesComplete = mockActiveQuest.objectives.every((obj) => obj.completed)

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
            <QuestTimer startedAt={mockActiveQuest.startedAt} />
            <Link href="/roadmap">
              <Button variant="outline" size="sm">
                Kembali ke Roadmap
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header Quest */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-balance">{mockActiveQuest.title}</h1>
              <p className="text-xl text-muted-foreground text-pretty">{mockActiveQuest.description}</p>
            </div>
            <div className="text-6xl animate-float">🛠️</div>
          </div>

          {/* Ringkasan Progress */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Progress Quest</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-2">{mockActiveQuest.progress}%</div>
                <Progress value={mockActiveQuest.progress} className="h-2 mb-2" />
                <p className="text-sm text-muted-foreground">
                  {completedObjectives}/{totalObjectives} objective selesai
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Progress XP</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-accent mb-2">
                  {earnedXP}/{totalXP}
                </div>
                <Progress value={(earnedXP / totalXP) * 100} className="h-2 mb-2" />
                <p className="text-sm text-muted-foreground">Poin pengalaman yang diperoleh</p>
              </CardContent>
            </Card>

            <Card className="border-chart-4/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Hadiah</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-chart-4 mb-2">+{mockActiveQuest.xpReward}</div>
                <p className="text-sm text-muted-foreground">XP setelah penyelesaian</p>
                {allObjectivesComplete && (
                  <Button onClick={handleCompleteQuest} disabled={isSubmitting} className="w-full mt-3 animate-glow">
                    {isSubmitting ? "Menyelesaikan..." : "Selesaikan Quest!"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Workspace Quest */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Konten Utama */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="objectives" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="objectives">Objectives</TabsTrigger>
                <TabsTrigger value="activities">Aktivitas</TabsTrigger>
                <TabsTrigger value="resources">Sumber Daya</TabsTrigger>
              </TabsList>

              {/* Objectives */}
              <TabsContent value="objectives">
                <Card>
                  <CardHeader>
                    <CardTitle>Objective Quest</CardTitle>
                    <CardDescription>Lacak progress Anda melalui setiap objective</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockActiveQuest.objectives.map((objective) => (
                        <div
                          key={objective.id}
                          className={`flex items-start space-x-4 p-4 rounded-lg border transition-all ${objective.completed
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
                                  Selesai ✓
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
                            {activity.completed ? "Selesai" : "Sedang Berjalan"}
                          </Badge>
                        </div>
                        <CardDescription>{activity.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {activity.type === "coding" && (
                          <div className="space-y-4">
                            <Label htmlFor="code-input">Kode Anda:</Label>
                            <Textarea
                              id="code-input"
                              placeholder="Tempel kode HTML/CSS Anda di sini..."
                              className="font-mono text-sm"
                              rows={8}
                            />
                            <Button variant="outline" className="bg-transparent">
                              Kirim Kode
                            </Button>
                          </div>
                        )}
                        {activity.type === "design" && (
                          <div className="space-y-4">
                            <Label htmlFor="design-url">URL Desain atau Screenshot:</Label>
                            <Input id="design-url" placeholder="https://website-anda.com atau unggah screenshot" />
                            <Button variant="outline" className="bg-transparent">
                              Kirim Desain
                            </Button>
                          </div>
                        )}
                        {activity.completed && (
                          <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
                            <p className="text-sm text-green-400">✓ Aktivitas berhasil diselesaikan!</p>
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
                    <CardTitle>Sumber Daya Pembelajaran</CardTitle>
                    <CardDescription>Materi yang membantu untuk quest ini</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Contoh Portfolio</h4>
                          <p className="text-sm text-muted-foreground">Inspirasi dan praktik terbaik</p>
                        </div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Buka ↗
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">Panduan Desain Responsif</h4>
                          <p className="text-sm text-muted-foreground">Dokumentasi MDN</p>
                        </div>
                        <Button variant="outline" size="sm" className="bg-transparent">
                          Buka ↗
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
            {/* Pelacak Progress */}
            <ProgressTracker objectives={mockActiveQuest.objectives} currentProgress={mockActiveQuest.progress} />

            {/* Catatan */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Catatan Quest</CardTitle>
                <CardDescription>Lacak pemikiran dan progress Anda</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Tulis catatan, ide, atau pertanyaan Anda di sini..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={6}
                />
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  Simpan Catatan
                </Button>
              </CardContent>
            </Card>

            {/* Aksi Cepat */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full bg-transparent">
                  Minta Bantuan
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Bagikan Progress
                </Button>
                <Link href="/roadmap">
                  <Button variant="outline" className="w-full bg-transparent">
                    Lihat Roadmap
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