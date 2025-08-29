import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

// Data quest contoh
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
    status: "published",
    completions: 234,
    averageRating: 4.8,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-15",
  },
  {
    id: "quest_2",
    title: "Bangun Website Interaktif Pertama Anda",
    description: "Buat website portfolio responsif menggunakan HTML, CSS, dan vanilla JavaScript.",
    type: "project",
    difficulty: "beginner",
    xpReward: 150,
    timeEstimate: "2-3 minggu",
    status: "published",
    completions: 189,
    averageRating: 4.6,
    createdAt: "2024-01-05",
    updatedAt: "2024-01-20",
  },
  {
    id: "quest_3",
    title: "Pelajari Dasar-dasar React",
    description: "Menyelami React dan pelajari komponen, state, props, dan hooks untuk membangun antarmuka pengguna yang dinamis.",
    type: "learning",
    difficulty: "intermediate",
    xpReward: 200,
    timeEstimate: "3-4 minggu",
    status: "published",
    completions: 156,
    averageRating: 4.9,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-25",
  },
  {
    id: "quest_4",
    title: "Pola JavaScript Tingkat Lanjut",
    description: "Kuasi konsep JavaScript lanjutan dan pola desain untuk pengembangan profesional.",
    type: "learning",
    difficulty: "advanced",
    xpReward: 300,
    timeEstimate: "4-5 minggu",
    status: "draft",
    completions: 0,
    averageRating: 0,
    createdAt: "2024-01-28",
    updatedAt: "2024-01-30",
  },
]

export default function AdminQuestsPage() {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-500/20 text-green-400 border-green-500/40"
      case "draft":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"
      case "archived":
        return "bg-red-500/20 text-red-400 border-red-500/40"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "learning":
        return "📚"
      case "project":
        return "🚀"
      case "challenge":
        return "⚡"
      default:
        return "📝"
    }
  }

  const publishedQuests = mockQuests.filter((q) => q.status === "published")
  const draftQuests = mockQuests.filter((q) => q.status === "draft")

  const QuestCard = ({ quest }: { quest: (typeof mockQuests)[0] }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="text-2xl">{getTypeIcon(quest.type)}</div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">{quest.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{quest.description}</p>
            </div>
          </div>
          <Badge className={getStatusColor(quest.status)} variant="outline">
            {quest.status === "published" ? "Diterbitkan" : quest.status === "draft" ? "Draft" : "Diarsipkan"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center space-x-4">
            <Badge className={getDifficultyColor(quest.difficulty)} variant="outline">
              {quest.difficulty === "beginner"
                ? "Pemula"
                : quest.difficulty === "intermediate"
                  ? "Menengah"
                  : "Lanjutan"}
            </Badge>
            <span className="text-sm text-muted-foreground">{quest.timeEstimate}</span>
            <span className="text-sm font-medium text-primary">{quest.xpReward} XP</span>
          </div>

          {quest.status === "published" && (
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Penyelesaian:</span>
                <p className="font-medium">{quest.completions}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Rating:</span>
                <p className="font-medium">⭐ {quest.averageRating.toFixed(1)}</p>
              </div>
            </div>
          )}

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Dibuat: {new Date(quest.createdAt).toLocaleDateString("id-ID")}</span>
            <span>Diperbarui: {new Date(quest.updatedAt).toLocaleDateString("id-ID")}</span>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
              Edit
            </Button>
            <Button variant="outline" size="sm" className="bg-transparent">
              Lihat
            </Button>
            {quest.status === "draft" && (
              <Button size="sm" className="bg-primary">
                Terbitkan
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Navigasi */}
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
            <Button>Buat Quest Baru</Button>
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
          <h1 className="text-4xl font-bold mb-2">Kelola Quest</h1>
          <p className="text-muted-foreground text-lg">Buat, edit, dan kelola semua quest pembelajaran</p>
        </div>

        {/* Statistik */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-primary mb-1">{mockQuests.length}</div>
              <p className="text-sm text-muted-foreground">Total Quest</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">{publishedQuests.length}</div>
              <p className="text-sm text-muted-foreground">Diterbitkan</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">{draftQuests.length}</div>
              <p className="text-sm text-muted-foreground">Draft</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-2xl font-bold text-accent mb-1">
                {mockQuests.reduce((acc, q) => acc + q.completions, 0).toLocaleString()}
              </div>
              <p className="text-sm text-muted-foreground">Total Penyelesaian</p>
            </CardContent>
          </Card>
        </div>

        {/* Pencarian dan Filter */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <Input placeholder="Cari quest..." className="md:max-w-sm" />
              <div className="flex space-x-2">
                <Button variant="outline" className="bg-transparent">
                  Filter Tingkat
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Filter Tipe
                </Button>
                <Button variant="outline" className="bg-transparent">
                  Filter Status
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daftar Quest */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">Semua Quest</TabsTrigger>
            <TabsTrigger value="published">Diterbitkan ({publishedQuests.length})</TabsTrigger>
            <TabsTrigger value="draft">Draft ({draftQuests.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {mockQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="published" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {publishedQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="draft" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {draftQuests.map((quest) => (
                <QuestCard key={quest.id} quest={quest} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}