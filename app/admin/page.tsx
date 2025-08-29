import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

// Mock admin data
const mockStats = {
  totalUsers: 1247,
  activeUsers: 892,
  totalQuests: 45,
  completedQuests: 3421,
  totalBadges: 24,
  badgesEarned: 1876,
  avgCompletionRate: 68,
  newUsersThisWeek: 34,
}

const mockRecentActivity = [
  {
    id: "1",
    type: "user_registered",
    message: "Fana si Petani mendaftar sebagai Frontend Developer",
    timestamp: "2024-01-30T10:30:00Z",
  },
  {
    id: "2",
    type: "quest_completed",
    message: "Prof Stanis menyelesaikan 'Master React Fundamentals'",
    timestamp: "2024-01-30T09:15:00Z",
  },
  {
    id: "3",
    type: "badge_earned",
    message: "Skylumie Horeg mendapatkan badge 'Konsisten'",
    timestamp: "2024-01-30T08:45:00Z",
  },
  {
    id: "4",
    type: "level_up",
    message: "Ouji Jawara naik ke Level 6",
    timestamp: "2024-01-29T16:20:00Z",
  },
]

export default function AdminDashboard() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user_registered":
        return "👤"
      case "quest_completed":
        return "✅"
      case "badge_earned":
        return "🏆"
      case "level_up":
        return "⭐"
      default:
        return "📝"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-foreground">SKILLQUEST</span>
            <Badge variant="secondary" className="ml-2">
              Admin
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/admin/users">
              <Button variant="outline" size="sm">
                Kelola Pengguna
              </Button>
            </Link>
            <Link href="/admin/quests">
              <Button variant="outline" size="sm">
                Kelola Quest
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm">
                Ke Situs Utama
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard Admin</h1>
          <p className="text-muted-foreground text-lg">Kelola platform SKILLQUEST dan pantau aktivitas pengguna</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Pengguna</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-1">{mockStats.totalUsers.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">+{mockStats.newUsersThisWeek} minggu ini</p>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Pengguna Aktif</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent mb-1">{mockStats.activeUsers.toLocaleString()}</div>
              <p className="text-sm text-muted-foreground">
                {Math.round((mockStats.activeUsers / mockStats.totalUsers) * 100)}% dari total
              </p>
            </CardContent>
          </Card>

          <Card className="border-chart-2/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Quest</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-4 mb-1">{mockStats.totalQuests}</div>
              <p className="text-sm text-muted-foreground">{mockStats.completedQuests.toLocaleString()} diselesaikan</p>
            </CardContent>
          </Card>

          <Card className="border-chart-2/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Tingkat Penyelesaian</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-2 mb-1">{mockStats.avgCompletionRate}%</div>
              <div className="space-y-2">
                <Progress value={mockStats.avgCompletionRate} className="h-2" />
                <p className="text-sm text-muted-foreground">Rata-rata</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
              <CardDescription>Kelola komponen utama platform</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 h-full">
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-chart-2/20 hover:border-chart-2/40 transition-colors cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">👥</span>
                    </div>
                    <CardTitle className="text-base">Kelola Pengguna</CardTitle>
                  </CardHeader>
                </Card>

                <Card className="border-chart-2/20 hover:border-chart-2/40 transition-colors cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">⚔️</span>
                    </div>
                    <CardTitle className="text-base">Kelola Quest</CardTitle>
                  </CardHeader>
                </Card>

                <Card className="border-chart-2/20 hover:border-chart-2/40 transition-colors cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">❓</span>
                    </div>
                    <CardTitle className="text-base">Kelola Pertanyaan</CardTitle>
                  </CardHeader>
                </Card>

                <Card className="border-chart-2/20 hover:border-chart-2/40 transition-colors cursor-pointer">
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🏆</span>
                    </div>
                    <CardTitle className="text-base">Kelola Badge</CardTitle>
                  </CardHeader>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
              <CardDescription>Pantau aktivitas pengguna secara real-time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/20">
                    <div className="text-xl">{getActivityIcon(activity.type)}</div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/admin/activity">
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  Lihat Semua Aktivitas
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Section */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Ringkasan Analitik</CardTitle>
              <CardDescription>Statistik platform dalam 30 hari terakhir</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold">Badge Diberikan</h4>
                  <div className="text-2xl font-bold text-primary">{mockStats.badgesEarned.toLocaleString()}</div>
                  <Progress value={(mockStats.badgesEarned / (mockStats.totalUsers * 3)) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Quest Diselesaikan</h4>
                  <div className="text-2xl font-bold text-accent">{mockStats.completedQuests.toLocaleString()}</div>
                  <Progress value={(mockStats.completedQuests / (mockStats.totalUsers * 5)) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Tingkat Keterlibatan</h4>
                  <div className="text-2xl font-bold text-chart-4">
                    {Math.round((mockStats.activeUsers / mockStats.totalUsers) * 100)}%
                  </div>
                  <Progress value={(mockStats.activeUsers / mockStats.totalUsers) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
