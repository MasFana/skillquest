import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { BadgeShowcase } from "@/components/gamification/badge-showcase"
import { StreakTracker } from "@/components/gamification/streak-tracker"

// Mock user data
const mockUser = {
  id: "user_1",
  name: "Alex Petualang",
  email: "alex@example.com",
  level: 5,
  xp: 1250,
  xpToNext: 1500,
  totalXp: 3750,
  role: "Frontend Developer",
  joinedAt: "2024-01-15",
  currentStreak: 12,
  longestStreak: 28,
  lastActivity: "2024-01-30",
  completedQuests: 8,
  totalQuests: 15,
  hoursLearned: 45,
  projectsCompleted: 3,
}

// Mock badges data
const mockBadges = [
  {
    id: "first_quest",
    name: "Petualang Pemula",
    description: "Selesaikan quest pertama Anda",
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
  {
    id: "first_project",
    name: "Pembuat Pertama",
    description: "Selesaikan proyek pertama Anda",
    icon: "🚀",
    rarity: "rare" as const,
    unlocked: true,
    unlockedAt: "2024-01-25",
  },
  {
    id: "level_5",
    name: "Naik Level",
    description: "Capai level 5",
    icon: "⭐",
    rarity: "epic" as const,
    unlocked: true,
    unlockedAt: "2024-01-29",
  },
  {
    id: "month_streak",
    name: "Dedikasi Tinggi",
    description: "Belajar 30 hari berturut-turut",
    icon: "💎",
    rarity: "legendary" as const,
    unlocked: false,
    progress: 12,
    maxProgress: 30,
  },
  {
    id: "master_frontend",
    name: "Master Frontend",
    description: "Selesaikan semua quest frontend",
    icon: "👑",
    rarity: "legendary" as const,
    unlocked: false,
    progress: 8,
    maxProgress: 15,
  },
]

export default function ProfilePage() {
  const completionRate = (mockUser.completedQuests / mockUser.totalQuests) * 100
  const levelProgress = (mockUser.xp / mockUser.xpToNext) * 100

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
            <Badge variant="secondary">Level {mockUser.level}</Badge>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex items-start space-x-6 mb-6">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-3xl font-bold text-primary-foreground">
              {mockUser.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{mockUser.name}</h1>
              <p className="text-xl text-muted-foreground mb-2">{mockUser.role}</p>
              <p className="text-sm text-muted-foreground">
                Bergabung sejak {new Date(mockUser.joinedAt).toLocaleDateString("id-ID")}
              </p>
            </div>
            <Button variant="outline" className="bg-transparent">
              Edit Profil
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="border-primary/20">
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-primary mb-1">Level {mockUser.level}</div>
                <p className="text-sm text-muted-foreground">Level Saat Ini</p>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-accent mb-1">{mockUser.totalXp.toLocaleString()}</div>
                <p className="text-sm text-muted-foreground">Total XP</p>
              </CardContent>
            </Card>
            <Card className="border-chart-4/20">
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-chart-4 mb-1">{mockUser.hoursLearned}</div>
                <p className="text-sm text-muted-foreground">Jam Belajar</p>
              </CardContent>
            </Card>
            <Card className="border-chart-2/20">
              <CardContent className="pt-6 text-center">
                <div className="text-2xl font-bold text-chart-2 mb-1">{mockUser.projectsCompleted}</div>
                <p className="text-sm text-muted-foreground">Proyek Selesai</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Profile Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="overview">Ringkasan</TabsTrigger>
            <TabsTrigger value="achievements">Pencapaian</TabsTrigger>
            <TabsTrigger value="stats">Statistik</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Progress Overview */}
              <Card>
                <CardHeader>
                  <CardTitle>Kemajuan Pembelajaran</CardTitle>
                  <CardDescription>Lacak kemajuan Anda dalam perjalanan karir</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Level Progress</span>
                      <span>
                        {mockUser.xp}/{mockUser.xpToNext} XP
                      </span>
                    </div>
                    <Progress value={levelProgress} className="h-3" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Quest Completion</span>
                      <span>
                        {mockUser.completedQuests}/{mockUser.totalQuests}
                      </span>
                    </div>
                    <Progress value={completionRate} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              {/* Streak Tracker */}
              <StreakTracker
                currentStreak={mockUser.currentStreak}
                longestStreak={mockUser.longestStreak}
                lastActivity={mockUser.lastActivity}
              />
            </div>

            {/* Recent Achievements */}
            <BadgeShowcase
              badges={mockBadges.filter((b) => b.unlocked).slice(-4)}
              title="Pencapaian Terbaru"
              showProgress={false}
            />
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <BadgeShowcase badges={mockBadges} />
          </TabsContent>

          {/* Stats Tab */}
          <TabsContent value="stats" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Statistik Pembelajaran</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Total Waktu Belajar</span>
                    <span className="font-semibold">{mockUser.hoursLearned} jam</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quest Diselesaikan</span>
                    <span className="font-semibold">{mockUser.completedQuests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Proyek Diselesaikan</span>
                    <span className="font-semibold">{mockUser.projectsCompleted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tingkat Penyelesaian</span>
                    <span className="font-semibold">{Math.round(completionRate)}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pencapaian</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Badge Terbuka</span>
                    <span className="font-semibold">{mockBadges.filter((b) => b.unlocked).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Streak Saat Ini</span>
                    <span className="font-semibold">{mockUser.currentStreak} hari</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Streak Terpanjang</span>
                    <span className="font-semibold">{mockUser.longestStreak} hari</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Level Tertinggi</span>
                    <span className="font-semibold">Level {mockUser.level}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
