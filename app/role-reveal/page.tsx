"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

// Data role contoh - akan diganti dengan panggilan API
const mockRole = {
  id: "role_1",
  name: "frontend_developer",
  title: "Frontend Developer",
  description:
    "Ciptakan pengalaman pengguna yang indah dan interaktif menggunakan teknologi web modern. Kuasai HTML, CSS, JavaScript, dan framework populer seperti React atau Vue.js.",
  icon: "🎨",
  color: "#3B82F6",
  matchPercentage: 87,
  keySkills: ["HTML/CSS", "JavaScript", "React", "UI/UX Design", "Responsive Design"],
  careerPath: [
    "Junior Frontend Developer",
    "Frontend Developer",
    "Senior Frontend Developer",
    "Lead Frontend Developer",
    "Frontend Architect",
  ],
  averageSalary: "$75.000 - $120.000",
  jobGrowth: "+13% (2022-2032)",
}

export default function RoleRevealPage() {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    // Animasi pengungkapan dramatis
    const timer = setTimeout(() => {
      setIsRevealed(true)
      setTimeout(() => setShowDetails(true), 1000)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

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
          <Badge variant="secondary">Quest Selesai</Badge>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Animasi Pengungkapan */}
        {!isRevealed && (
          <div className="text-center py-20">
            <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-6"></div>
            <h2 className="text-2xl font-bold mb-2">Menganalisis Jawaban Anda...</h2>
            <p className="text-muted-foreground">Menemukan kecocokan karir teknologi yang sempurna untuk Anda</p>
          </div>
        )}

        {/* Pengungkapan Role */}
        {isRevealed && (
          <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-5 duration-1000">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-5xl font-bold mb-4">Quest Anda Mengungkapkan...</h1>
              <div className="text-8xl mb-6 animate-float">{mockRole.icon}</div>
              <h2 className="text-4xl font-bold text-primary mb-2 animate-text-glow">{mockRole.title}</h2>
              <div className="flex items-center justify-center space-x-4 mb-6">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {mockRole.matchPercentage}% Kecocokan
                </Badge>
                <Progress value={mockRole.matchPercentage} className="w-32 h-3" />
              </div>
            </div>

            {/* Deskripsi Role */}
            <Card className="border-primary/20 animate-glow">
              <CardHeader>
                <CardTitle className="text-2xl">Panggilan Anda</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground text-pretty">{mockRole.description}</p>
              </CardContent>
            </Card>

            {/* Detail */}
            {showDetails && (
              <div className="grid md:grid-cols-2 gap-6 animate-in fade-in-0 slide-in-from-bottom-3 duration-700">
                {/* Keterampilan Utama */}
                <Card>
                  <CardHeader>
                    <CardTitle>Keterampilan Utama untuk Dikuasai</CardTitle>
                    <CardDescription>Teknologi dan konsep esensial untuk peran ini</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {mockRole.keySkills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="bg-primary/10">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Jalur Karir */}
                <Card>
                  <CardHeader>
                    <CardTitle>Progresi Karir</CardTitle>
                    <CardDescription>Jalur perkembangan tipikal di bidang ini</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockRole.careerPath.map((level, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className={index === 0 ? "font-semibold text-primary" : ""}>{level}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Informasi Pasar */}
                <Card>
                  <CardHeader>
                    <CardTitle>Prospek Pasar</CardTitle>
                    <CardDescription>Proyeksi gaji dan pertumbuhan</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Gaji Rata-Rata</p>
                      <p className="text-lg font-semibold text-chart-4">{mockRole.averageSalary}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Pertumbuhan Pekerjaan</p>
                      <p className="text-lg font-semibold text-chart-4">{mockRole.jobGrowth}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Langkah Selanjutnya */}
                <Card className="border-accent/20">
                  <CardHeader>
                    <CardTitle>Siap Memulai?</CardTitle>
                    <CardDescription>Mulai perjalanan belajar Anda dengan quest yang dipersonalisasi</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/roadmap">
                      <Button className="w-full animate-glow">Lihat Roadmap Saya</Button>
                    </Link>
                    <Link href="/dashboard">
                      <Button variant="outline" className="w-full bg-transparent">
                        Pergi ke Dashboard
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}