"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

// Data penyelesaian contoh
const mockCompletion = {
  quest: {
    id: "quest_2",
    title: "Bangun Website Interaktif Pertama Anda",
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
  badges: [{ id: "badge_1", name: "Langkah Pertama", icon: "🌟", description: "Selesaikan quest pertama Anda" }],
  nextQuest: {
    id: "quest_3",
    title: "Pelajari Dasar-dasar React",
    icon: "📚",
  },
}

export default function QuestCompletePage() {
  const [showCelebration, setShowCelebration] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Urutan animasi perayaan
    setTimeout(() => setShowCelebration(true), 500)
    setTimeout(() => setShowDetails(true), 2000)
  }, [])

  const leveledUp = mockCompletion.user.newLevel > mockCompletion.user.previousLevel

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
          <Badge variant="secondary">Quest Selesai!</Badge>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header Perayaan */}
        <div className="text-center mb-12">
          {showCelebration && (
            <div className="animate-in zoom-in-50 duration-1000">
              <div className="text-8xl mb-6 animate-bounce">{mockCompletion.quest.icon}</div>
              <h1 className="text-5xl font-bold mb-4 animate-text-glow">Quest Selesai!</h1>
              <p className="text-2xl text-muted-foreground mb-6">
                Anda telah berhasil menyelesaikan "{mockCompletion.quest.title}"
              </p>

              {/* Hadiah XP */}
              <div className="inline-flex items-center space-x-2 bg-primary/20 px-6 py-3 rounded-full">
                <span className="text-3xl">⭐</span>
                <span className="text-2xl font-bold text-primary">+{mockCompletion.quest.xpReward} XP</span>
              </div>
            </div>
          )}
        </div>

        {/* Hadiah dan Progress */}
        {showDetails && (
          <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-5 duration-700">
            {/* Progress Level */}
            <Card className="border-primary/20 animate-glow">
              <CardHeader>
                <CardTitle className="text-2xl text-center">{leveledUp ? "🎉 Naik Level!" : "Pembaruan Progress"}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  {leveledUp ? (
                    <div>
                      <p className="text-lg text-muted-foreground mb-4">Selamat! Anda telah mencapai level baru!</p>
                      <div className="flex items-center justify-center space-x-4 text-3xl font-bold">
                        <span>Level {mockCompletion.user.previousLevel}</span>
                        <span className="text-primary">→</span>
                        <span className="text-primary animate-pulse">Level {mockCompletion.user.newLevel}</span>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-lg text-muted-foreground mb-4">Progress Level Saat Ini</p>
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

            {/* Badge yang Diperoleh */}
            {mockCompletion.badges.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Badge Baru Diperoleh!</CardTitle>
                  <CardDescription>Anda telah membuka pencapaian baru</CardDescription>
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

            {/* Langkah Selanjutnya */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Lanjutkan Perjalanan Anda</CardTitle>
                  <CardDescription>Siap untuk tantangan selanjutnya?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="text-2xl">{mockCompletion.nextQuest.icon}</div>
                    <div>
                      <p className="font-medium">{mockCompletion.nextQuest.title}</p>
                      <p className="text-sm text-muted-foreground">Quest yang direkomendasikan selanjutnya</p>
                    </div>
                  </div>
                  <Link href={`/quests/${mockCompletion.nextQuest.id}`}>
                    <Button className="w-full animate-glow">Mulai Quest Selanjutnya</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Jelajahi Lebih Banyak</CardTitle>
                  <CardDescription>Lihat progress dan opsi Anda</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/roadmap">
                    <Button variant="outline" className="w-full bg-transparent">
                      Lihat Roadmap
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button variant="outline" className="w-full bg-transparent">
                      Pergi ke Dashboard
                    </Button>
                  </Link>
                  <Link href="/profile">
                    <Button variant="outline" className="w-full bg-transparent">
                      Lihat Profil
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Bagikan Pencapaian */}
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle>Bagikan Pencapaian Anda</CardTitle>
                <CardDescription>Beri tahu orang lain tentang progress Anda!</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-3">
                  <Button variant="outline" className="bg-transparent">
                    Bagikan di Twitter
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    Bagikan di LinkedIn
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    Salin Link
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