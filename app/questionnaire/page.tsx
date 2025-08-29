"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { QuestionCard } from "@/components/questionnaire/question-card"

// Mock questions data - will be replaced with API call
const mockQuestions = [
  {
    id: "q1",
    text: "Bagaimana tingkat kegemaran Anda dalam menciptakan desain visual dan antarmuka pengguna?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak sama sekali", "Sedikit", "Sedang", "Cukup", "Ekstrem"],
    },
    category: "interests",
    order: 1,
  },
  {
    id: "q2",
    text: "Bagaimana nyaman Anda dengan menulis dan memperbaiki kode?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak nyaman", "Sedikit nyaman", "Moderat", "Sangat nyaman", "Ekstrem"],
    },
    category: "skills",
    order: 2,
  },
  {
    id: "q3",
    text: "Aktivitas apa yang paling menarik bagi Anda?",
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
    order: 3,
  },
  {
    id: "q4",
    text: "Bagaimana pentingnya keseimbangan antara pekerjaan dan kehidupan pribadi bagi Anda?",
    type: "scale",
    options: {
      min: 1,
      max: 5,
      labels: ["Tidak penting", "Sedikit penting", "Moderat", "Sangat penting", "Ekstrem"],
    },
    category: "values",
    order: 4,
  },
  {
    id: "q5",
    text: "Apakah Anda lebih suka bekerja pada proyek sendiri atau dalam tim?",
    type: "multiple_choice",
    options: {
      options: [
        "Sangat suka sendiri",
        "Suka sendiri",
        "Tidak ada preferensi",
        "Suka dalam tim",
        "Sangat suka dalam tim",
      ],
    },
    category: "personality",
    order: 5,
  },
]

export default function QuestionnairePage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [isLoading, setIsLoading] = useState(false)

  const currentQuestion = mockQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / mockQuestions.length) * 100
  const isLastQuestion = currentQuestionIndex === mockQuestions.length - 1

  const handleResponse = (questionId: string, answer: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: answer,
    }))
  }

  const handleNext = () => {
    if (isLastQuestion) {
      handleSubmit()
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)

    // TODO: Submit responses to API and calculate role
    console.log("[v0] Submitting questionnaire responses:", responses)

    // Simulate API call and role calculation
    setTimeout(() => {
      setIsLoading(false)
      // Redirect to role reveal page
      window.location.href = "/role-reveal"
    }, 2000)
  }

  const hasCurrentResponse = responses[currentQuestion?.id]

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
          <Badge variant="secondary">
            Pertanyaan {currentQuestionIndex + 1} dari {mockQuestions.length}
          </Badge>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Quest Penemuan Karir</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Jawab pertanyaan-pertanyaan ini untuk menemukan jalur karir teknologi ideal Anda
          </p>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Kemajuan</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        {/* Question Card */}
        {currentQuestion && (
          <div className="mb-8">
            <QuestionCard
              question={currentQuestion}
              response={responses[currentQuestion.id]}
              onResponse={(answer) => handleResponse(currentQuestion.id, answer)}
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="bg-transparent"
          >
            Sebelumnya
          </Button>

          <div className="flex items-center space-x-2">
            {mockQuestions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index < currentQuestionIndex
                    ? "bg-primary"
                    : index === currentQuestionIndex
                      ? "bg-primary/50"
                      : "bg-muted"
                }`}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            disabled={!hasCurrentResponse || isLoading}
            className={isLastQuestion ? "animate-glow" : ""}
          >
            {isLoading ? "Menghitung..." : isLastQuestion ? "Temukan Peran Saya" : "Selanjutnya"}
          </Button>
        </div>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Luangkan waktu Anda dan jawab dengan jujur untuk hasil yang paling akurat
          </p>
        </div>
      </div>
    </div>
  )
}
