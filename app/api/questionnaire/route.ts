import { NextResponse } from "next/server"

// Mock questions data - will be replaced with database queries
const mockQuestions = [
  {
    id: "q1",
    text: "Seberapa besar Anda menikmati membuat desain visual dan antarmuka pengguna?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak sama sekali", "Sedikit", "Cukup", "Lumayan", "Sangat"],
    },
    category: "interests",
    weight: 1.0,
    order: 1,
  },
  {
    id: "q2",
    text: "Seberapa nyaman Anda dengan menulis dan debugging kode?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak nyaman", "Sedikit nyaman", "Cukup nyaman", "Sangat nyaman", "Amat sangat nyaman"],
    },
    category: "skills",
    weight: 1.0,
    order: 2,
  },
  {
    id: "q3",
    text: "Aktivitas mana yang paling menarik minat Anda?",
    type: "multiple_choice",
    options: {
      options: [
        "Membangun antarmuka pengguna",
        "Bekerja dengan database",
        "Menganalisis pola data",
        "Mengamankan sistem",
        "Mengelola infrastruktur",
      ],
    },
    category: "interests",
    weight: 1.0,
    order: 3,
  },
  {
    id: "q4",
    text: "Seberapa penting keseimbangan kerja-hidup bagi Anda?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak penting", "Sedikit penting", "Cukup penting", "Sangat penting", "Amat sangat penting"],
    },
    category: "values",
    weight: 0.8,
    order: 4,
  },
  {
    id: "q5",
    text: "Apakah Anda lebih suka bekerja pada proyek sendiri atau dalam tim?",
    type: "multiple_choice",
    options: {
      options: ["Sangat suka sendiri", "Suka sendiri", "Tidak ada preferensi", "Suka tim", "Sangat suka tim"],
    },
    category: "personality",
    weight: 0.9,
    order: 5,
  },
]

export async function GET() {
  try {
    // TODO: Replace with actual database query
    // const questions = await prisma.question.findMany({
    //   where: { isActive: true },
    //   orderBy: { order: 'asc' }
    // })

    return NextResponse.json({
      success: true,
      questions: mockQuestions,
    })
  } catch (error) {
    console.error("[v0] Error fetching questions:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch questions" }, { status: 500 })
  }
}
