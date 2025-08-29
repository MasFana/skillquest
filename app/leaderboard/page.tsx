import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

// Mock leaderboard data
const mockLeaderboard = [
  {
    id: "user_1",
    name: "Sarah Developer",
    level: 8,
    xp: 4250,
    role: "Full-Stack Developer",
    completedQuests: 15,
    streak: 45,
    avatar: "S",
  },
  {
    id: "user_2",
    name: "Mike Coder",
    level: 7,
    xp: 3800,
    role: "Backend Developer",
    completedQuests: 12,
    streak: 32,
    avatar: "M",
  },
  {
    id: "user_3",
    name: "Alex Petualang",
    level: 5,
    xp: 1250,
    role: "Frontend Developer",
    completedQuests: 8,
    streak: 12,
    avatar: "A",
    isCurrentUser: true,
  },
  {
    id: "user_4",
    name: "Lisa Designer",
    level: 6,
    xp: 2100,
    role: "UI/UX Designer",
    completedQuests: 10,
    streak: 28,
    avatar: "L",
  },
  {
    id: "user_5",
    name: "John Analyst",
    level: 4,
    xp: 980,
    role: "Data Scientist",
    completedQuests: 6,
    streak: 8,
    avatar: "J",
  },
]

export default function LeaderboardPage() {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return "🥇"
      case 2:
        return "🥈"
      case 3:
        return "🥉"
      default:
        return `#${rank}`
    }
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "text-yellow-400"
      case 2:
        return "text-gray-400"
      case 3:
        return "text-orange-400"
      default:
        return "text-muted-foreground"
    }
  }

  const sortedByXP = [...mockLeaderboard].sort((a, b) => b.xp - a.xp)
  const sortedByQuests = [...mockLeaderboard].sort((a, b) => b.completedQuests - a.completedQuests)
  const sortedByStreak = [...mockLeaderboard].sort((a, b) => b.streak - a.streak)

  const LeaderboardList = ({ users, sortBy }: { users: typeof mockLeaderboard; sortBy: string }) => (
    <div className="space-y-3">
      {users.map((user, index) => {
        const rank = index + 1
        return (
          <Card
            key={user.id}
            className={`transition-all hover:scale-[1.02] ${
              user.isCurrentUser ? "border-primary/40 bg-primary/5" : "border-border"
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className={`text-2xl font-bold ${getRankColor(rank)} min-w-[3rem] text-center`}>
                  {getRankIcon(rank)}
                </div>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{user.name}</h3>
                    {user.isCurrentUser && (
                      <Badge variant="secondary" className="text-xs">
                        Anda
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{user.role}</p>
                </div>
                <div className="text-right space-y-1">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="font-bold text-primary">Level {user.level}</div>
                      <div className="text-xs text-muted-foreground">Level</div>
                    </div>
                    {sortBy === "xp" && (
                      <div className="text-center">
                        <div className="font-bold text-accent">{user.xp.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">XP</div>
                      </div>
                    )}
                    {sortBy === "quests" && (
                      <div className="text-center">
                        <div className="font-bold text-chart-4">{user.completedQuests}</div>
                        <div className="text-xs text-muted-foreground">Quest</div>
                      </div>
                    )}
                    {sortBy === "streak" && (
                      <div className="text-center">
                        <div className="font-bold text-chart-2">{user.streak}</div>
                        <div className="text-xs text-muted-foreground">Streak</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )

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
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Profil
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">🏆 Papan Peringkat</h1>
          <p className="text-xl text-muted-foreground">Lihat bagaimana Anda dibandingkan dengan petualang lain</p>
        </div>

        {/* Leaderboard Tabs */}
        <Tabs defaultValue="xp" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="xp">XP</TabsTrigger>
            <TabsTrigger value="quests">Quest</TabsTrigger>
            <TabsTrigger value="streak">Streak</TabsTrigger>
          </TabsList>

          <TabsContent value="xp" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Peringkat berdasarkan XP</CardTitle>
                <CardDescription>Petualang dengan pengalaman terbanyak</CardDescription>
              </CardHeader>
              <CardContent>
                <LeaderboardList users={sortedByXP} sortBy="xp" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quests" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Peringkat berdasarkan Quest</CardTitle>
                <CardDescription>Petualang dengan quest terbanyak diselesaikan</CardDescription>
              </CardHeader>
              <CardContent>
                <LeaderboardList users={sortedByQuests} sortBy="quests" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="streak" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Peringkat berdasarkan Streak</CardTitle>
                <CardDescription>Petualang dengan konsistensi terbaik</CardDescription>
              </CardHeader>
              <CardContent>
                <LeaderboardList users={sortedByStreak} sortBy="streak" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardContent className="pt-6 text-center">
            <h3 className="text-xl font-bold mb-2">Ingin naik peringkat?</h3>
            <p className="text-muted-foreground mb-4">
              Selesaikan lebih banyak quest dan pertahankan streak harian Anda!
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/roadmap">
                <Button>Lihat Quest</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="bg-transparent">
                  Ke Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
