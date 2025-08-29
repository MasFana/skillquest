import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { BadgeShowcase } from "@/components/gamification/badge-showcase"
import { StreakTracker } from "@/components/gamification/streak-tracker"

export default function DashboardPage() {
  // Mock user data - will be replaced with real data later
  const user = {
    name: "Alex",
    level: 3,
    xp: 750,
    xpToNext: 1000,
    role: "Frontend Developer",
    completedQuests: 5,
    totalQuests: 12,
    currentStreak: 12,
    longestStreak: 28,
    lastActivity: "2024-01-30",
  }

  const recentBadges = [
    {
      id: "first_quest",
      name: "Petualang Pemula",
      description: "Selesaikan quest pertama",
      icon: "🎯",
      rarity: "common" as const,
      unlocked: true,
      unlockedAt: "2024-01-16",
    },
    {
      id: "week_streak",
      name: "Konsisten",
      description: "Belajar 7 hari berturut-turut",
      icon: "🔥",
      rarity: "rare" as const,
      unlocked: true,
      unlockedAt: "2024-01-22",
    },
  ]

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
            <Badge variant="secondary">Level {user.level}</Badge>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Profil
              </Button>
            </Link>
            <Link href="/leaderboard">
              <Button variant="outline" size="sm">
                Peringkat
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Selamat datang kembali, {user.name}!</h1>
          <p className="text-muted-foreground text-lg">
            Lanjutkan perjalanan Anda sebagai <span className="text-primary font-semibold">{user.role}</span>
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Level Saat Ini</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">Level {user.level}</div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{user.xp} XP</span>
                  <span>{user.xpToNext} XP</span>
                </div>
                <Progress value={(user.xp / user.xpToNext) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Kemajuan Quest</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent mb-2">
                {user.completedQuests}/{user.totalQuests}
              </div>
              <div className="space-y-2">
                <Progress value={(user.completedQuests / user.totalQuests) * 100} className="h-2" />
                <p className="text-sm text-muted-foreground">Quest diselesaikan</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-chart-4/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Jalur Karir</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-4 mb-2">{user.role}</div>
              <p className="text-sm text-muted-foreground">Spesialisasi pilihan Anda</p>
              <Link href="/roadmap">
                <Button variant="outline" size="sm" className="mt-3 bg-transparent">
                  Lihat Roadmap
                </Button>
              </Link>
            </CardContent>
          </Card>

          <div className="md:col-span-1">
            <StreakTracker
              currentStreak={user.currentStreak}
              longestStreak={user.longestStreak}
              lastActivity={user.lastActivity}
            />
          </div>
        </div>

        <div className="mb-8">
          <BadgeShowcase badges={recentBadges} title="Pencapaian Terbaru" showProgress={false} />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Lanjutkan Perjalanan Anda</CardTitle>
              <CardDescription>Ambil dari tempat Anda berhenti dan terus maju</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/quests">
                <Button className="w-full">Lihat Quest Tersedia</Button>
              </Link>
              <Link href="/roadmap">
                <Button variant="outline" className="w-full bg-transparent">
                  Cek Roadmap
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Jelajahi Lebih Banyak</CardTitle>
              <CardDescription>Temukan peluang dan fitur baru</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/profile">
                <Button variant="outline" className="w-full bg-transparent">
                  Lihat Profil & Pencapaian
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button variant="outline" className="w-full bg-transparent">
                  Papan Peringkat
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
