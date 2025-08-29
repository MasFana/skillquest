import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-glow">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-foreground">SKILLQUEST</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">Masuk</Button>
            </Link>
            <Link href="/register">
              <Button>Mulai Quest</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 animate-float" variant="secondary">
            🎮 Penemuan Karir Bergamifikasi
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Mulai
            <span className="text-primary animate-text-glow"> Skill Quest</span> Anda
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Temukan jalur karir teknologi ideal Anda melalui perjalanan bergaya RPG yang epik. Tingkatkan skill Anda,
            selesaikan quest, dan buka potensi Anda di dunia teknologi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8 py-6 animate-glow">
                Mulai Perjalanan Anda
              </Button>
            </Link>
            <Link href="/questionnaire">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                Ikuti Kuis Karir
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Tingkatkan Karir Anda</h2>
            <p className="text-xl text-muted-foreground">
              Rasakan bimbingan karir seperti tidak pernah ada sebelumnya dengan pendekatan gamifikasi kami
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <CardTitle>Temukan Peran Anda</CardTitle>
                <CardDescription>
                  Ikuti kuesioner komprehensif kami untuk mengungkap jalur karir teknologi ideal Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Pencocokan berdasarkan kepribadian</li>
                  <li>• Penilaian keterampilan</li>
                  <li>• Evaluasi minat</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-accent/20 hover:border-accent/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">⚔️</span>
                </div>
                <CardTitle>Selesaikan Quest</CardTitle>
                <CardDescription>
                  Ikuti jalur pembelajaran terstruktur dengan proyek dunia nyata dan tantangan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Proyek praktis</li>
                  <li>• Tingkat kesulitan progresif</li>
                  <li>• Keterampilan relevan industri</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-chart-4/20 hover:border-chart-4/40 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <CardTitle>Dapatkan Reward</CardTitle>
                <CardDescription>
                  Raih XP, buka badge, dan lacak kemajuan Anda saat memajukan karir Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Sistem XP dan leveling</li>
                  <li>• Badge pencapaian</li>
                  <li>• Pelacakan kemajuan</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Career Paths Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pilih Jalur Anda</h2>
            <p className="text-xl text-muted-foreground">
              Jelajahi berbagai peran karir teknologi dan temukan yang paling cocok untuk Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Frontend Developer", icon: "🎨", color: "bg-blue-500/20 border-blue-500/40" },
              { name: "Backend Developer", icon: "⚙️", color: "bg-green-500/20 border-green-500/40" },
              { name: "Full-Stack Developer", icon: "🚀", color: "bg-purple-500/20 border-purple-500/40" },
              { name: "Data Scientist", icon: "📊", color: "bg-orange-500/20 border-orange-500/40" },
              { name: "DevOps Engineer", icon: "🔧", color: "bg-red-500/20 border-red-500/40" },
              { name: "Mobile Developer", icon: "📱", color: "bg-cyan-500/20 border-cyan-500/40" },
              { name: "UI/UX Designer", icon: "🎯", color: "bg-pink-500/20 border-pink-500/40" },
              { name: "Cybersecurity", icon: "🛡️", color: "bg-red-600/20 border-red-600/40" },
            ].map((role, index) => (
              <Card key={index} className={`${role.color} hover:scale-105 transition-transform cursor-pointer`}>
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{role.icon}</div>
                  <CardTitle className="text-sm">{role.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/10">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Siap Memulai Quest Anda?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Bergabunglah dengan ribuan calon profesional teknologi yang telah menemukan jalur karir ideal mereka
          </p>
          <Link href="/register">
            <Button size="lg" className="text-lg px-12 py-6 animate-glow">
              Mulai Petualangan Anda Sekarang
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
            <span className="text-lg font-bold">SKILLQUEST</span>
          </div>
          <p className="text-muted-foreground">
            Bimbingan karir bergamifikasi untuk generasi baru profesional teknologi
          </p>
        </div>
      </footer>
    </div>
  )
}
