import { type NextRequest, NextResponse } from "next/server"

// Mock role scoring data - will be replaced with database queries
const roleScores = {
  role_1: {
    // Frontend Developer
    q1: 0.9, // Visual design interest
    q2: 0.8, // Coding comfort
    q3: 0.95, // UI building interest
    q4: 0.5, // Work-life balance (neutral)
    q5: 0.7, // Team preference
  },
  role_2: {
    // Backend Developer
    q1: 0.3, // Visual design interest (low)
    q2: 0.9, // Coding comfort (high)
    q3: 0.85, // Database work interest
    q4: 0.5, // Work-life balance (neutral)
    q5: 0.6, // Team preference
  },
  role_4: {
    // Data Scientist
    q1: 0.4, // Visual design interest (low-medium)
    q2: 0.7, // Some coding needed
    q3: 0.9, // Data analysis interest
    q4: 0.6, // Work-life balance
    q5: 0.5, // Team preference (neutral)
  },
}

const roles = {
  role_1: {
    id: "role_1",
    name: "frontend_developer",
    title: "Pengembang Frontend",
    description:
      "Ciptakan pengalaman pengguna yang indah dan interaktif menggunakan teknologi web modern. Kuasai HTML, CSS, JavaScript, dan framework populer seperti React atau Vue.js.",
    icon: "🎨",
    color: "#3B82F6",
  },
  role_2: {
    id: "role_2",
    name: "backend_developer",
    title: "Pengembang Backend",
    description:
      "Bangun aplikasi server-side yang kuat dan API. Bekerja dengan database, logika server, dan pastikan aplikasi berjalan lancar di balik layar.",
    icon: "⚙️",
    color: "#10B981",
  },
  role_4: {
    id: "role_4",
    name: "data_scientist",
    title: "Ilmuwan Data",
    description:
      "Ekstrak wawasan dari data menggunakan analisis statistik, pembelajaran mesin, dan visualisasi data. Ubah data mentah menjadi intelijen bisnis yang dapat ditindaklanjuti.",
    icon: "📊",
    color: "#F59E0B",
  },
}

function calculateRoleMatch(responses: Record<string, any>) {
  const roleMatchScores: Record<string, number> = {}

  // Calculate score for each role
  for (const [roleId, roleScoring] of Object.entries(roleScores)) {
    let totalScore = 0
    let totalWeight = 0

    for (const [questionId, weight] of Object.entries(roleScoring)) {
      if (responses[questionId] !== undefined) {
        let responseScore = 0
        const response = responses[questionId]

        // Convert response to score (0-1)
        if (typeof response === "number") {
          // Scale responses (1-5) to 0-1
          responseScore = (response - 1) / 4
        } else if (typeof response === "string") {
          // Multiple choice - simple mapping for demo
          const choiceIndex = [
            "Membangun antarmuka pengguna",
            "Bekerja dengan database",
            "Menganalisis pola data",
            "Mengamankan sistem",
            "Mengelola infrastruktur",
          ].indexOf(response)
          if (choiceIndex !== -1) {
            // Map choices to role preferences
            if (roleId === "role_1" && choiceIndex === 0)
              responseScore = 1 // UI for Frontend
            else if (roleId === "role_2" && choiceIndex === 1)
              responseScore = 1 // DB for Backend
            else if (roleId === "role_4" && choiceIndex === 2)
              responseScore = 1 // Data for Data Scientist
            else responseScore = 0.2 // Low score for non-matching choices
          }
        }

        totalScore += responseScore * (weight as number)
        totalWeight += weight as number
      }
    }

    roleMatchScores[roleId] = totalWeight > 0 ? (totalScore / totalWeight) * 100 : 0
  }

  // Find best matching role
  const bestRoleId = Object.entries(roleMatchScores).reduce((a, b) =>
    roleMatchScores[a[0]] > roleMatchScores[b[0]] ? a : b,
  )[0]

  return {
    bestRole: roles[bestRoleId as keyof typeof roles],
    matchPercentage: Math.round(roleMatchScores[bestRoleId]),
    allScores: roleMatchScores,
  }
}

export async function POST(request: NextRequest) {
  try {
    const { responses, userId } = await request.json()

    console.log("[v0] Processing questionnaire responses:", responses)

    // Calculate role match
    const result = calculateRoleMatch(responses)

    // TODO: Save responses and result to database
    // await prisma.userResponse.createMany({
    //   data: Object.entries(responses).map(([questionId, answer]) => ({
    //     userId,
    //     questionId,
    //     answer
    //   }))
    // })

    // await prisma.user.update({
    //   where: { id: userId },
    //   data: { roleId: result.bestRole.id }
    // })

    return NextResponse.json({
      success: true,
      result,
    })
  } catch (error) {
    console.error("[v0] Error processing questionnaire:", error)
    return NextResponse.json({ success: false, error: "Failed to process questionnaire" }, { status: 500 })
  }
}
