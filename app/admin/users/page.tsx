import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

// Mock users data
const mockUsers = [
  {
    id: "user_1",
    name: "Alex Petualang",
    email: "alex@example.com",
    role: "Frontend Developer",
    level: 5,
    xp: 1250,
    completedQuests: 8,
    joinedAt: "2024-01-15",
    lastActive: "2024-01-30",
    status: "active",
    streak: 12,
  },
  {
    id: "user_2",
    name: "Sarah Developer",
    email: "sarah@example.com",
    role: "Full-Stack Developer",
    level: 8,
    xp: 4250,
    completedQuests: 15,
    joinedAt: "2023-12-01",
    lastActive: "2024-01-30",
    status: "active",
    streak: 45,
  },
  {
    id: "user_3",
    name: "Mike Coder",
    email: "mike@example.com",
    role: "Backend Developer",
    level: 7,
    xp: 3800,
    completedQuests: 12,
    joinedAt: "2023-11-20",
    lastActive: "2024-01-29",
    status: "active",
    streak: 32,
  },
  {
    id: "user_4",
    name: "Lisa Designer",
    email: "lisa@example.com",
    role: "UI/UX Designer",
    level: 6,
    xp: 2100,
    completedQuests: 10,
    joinedAt: "2024-01-10",
    lastActive: "2024-01-25",
    status: "inactive",
    streak: 0,
  },
]

export default function AdminUsersPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/40"
      case "inactive":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      case "suspended":
        return "bg-red-500/20 text-red-400 border-red-500/40"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const activeUsers = mockUsers.filter((u) => u.status === "active")
  const inactiveUsers = mockUsers.filter((u) => u.status === "inactive")

  const UserCard = ({ user }: { user: (typeof mockUsers)[0] }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-lg font-bold text-primary-foreground">
              {user.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold">{user.name}</h3>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Badge className={getStatusColor(user.status)} variant="outline">
            {user.status === "active" ? "Aktif" : "Tidak Aktif"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Peran:</span>
              <p className="font-medium">{user.role}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Level:</span>
              <p className="font-medium text-primary">Level {user.level}</p>
            </div>
            <div>
              <span className="text-muted-foreground">XP:</span>
              <p className="font-medium">{user.xp.toLocaleString()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Quest:</span>
              <p className="font-medium">{user.completedQuests}</p>
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Bergabung: {new Date(user.joinedAt).toLocaleDateString("id-ID")}</span>
            <span>Aktif: {new Date(user.lastActive).toLocaleDateString("id-ID")}</span>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              Lihat Detail
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              Edit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold text-foreground">SKILLQUEST</span>
            </Link>
            <Badge variant="secondary">Admin</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/admin">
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
          <h1 className="text-4xl font-bold mb-2">Kelola Pengguna</h1>
          <p className="text-muted-foreground text-lg">Pantau dan kelola semua pengguna SKILLQUEST</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary mb-1">{mockUsers.length}</div>
              <p className="text-sm text-muted-foreground">Total Pengguna</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">{activeUsers.length}</div>
              <p className="text-sm text-muted-foreground">Pengguna Aktif</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">{inactiveUsers.length}</div>
              <p className="text-sm text-muted-foreground">Tidak Aktif</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-accent mb-1">
                {Math.round(mockUsers.reduce((acc, u) => acc + u.xp, 0) / mockUsers.length).toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground">Rata-rata XP</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <Input placeholder="Cari pengguna..." className="md:max-w-sm" />
              <div className="flex space-x-2">
                <Button variant="outline" className="bg-transparent">
                  Filter Peran
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Filter Status
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Export Data
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">Semua Pengguna</TabsTrigger>
            <TabsTrigger value="active">Aktif ({activeUsers.length})</TabsTrigger>
            <TabsTrigger value="inactive">Tidak Aktif ({inactiveUsers.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="inactive" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {inactiveUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
