"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

interface Question {
  id: string
  text: string
  type: string
  options: any
  category: string
  order: number
}

interface QuestionCardProps {
  question: Question
  response?: any
  onResponse: (answer: any) => void
}

export function QuestionCard({ question, response, onResponse }: QuestionCardProps) {
  const [sliderValue, setSliderValue] = useState<number[]>(response ? [response] : [3])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "interests":
        return "bg-blue-500/20 text-blue-400 border-blue-500/40"
      case "skills":
        return "bg-green-500/20 text-green-400 border-green-500/40"
      case "values":
        return "bg-purple-500/20 text-purple-400 border-purple-500/40"
      case "personality":
        return "bg-orange-500/20 text-orange-400 border-orange-500/40"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const handleSliderChange = (value: number[]) => {
    setSliderValue(value)
    onResponse(value[0])
  }

  const handleMultipleChoice = (option: string) => {
    onResponse(option)
  }

  return (
    <Card className="border-primary/20 animate-in slide-in-from-right-5 duration-300">
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge className={getCategoryColor(question.category)} variant="outline">
            {question.category.charAt(0).toUpperCase() + question.category.slice(1)}
          </Badge>
          <span className="text-sm text-muted-foreground">Question {question.order}</span>
        </div>
        <CardTitle className="text-2xl text-balance">{question.text}</CardTitle>
        <CardDescription>Pilih opsi yang paling sesuai dengan preferensi atau pengalaman Anda</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {question.type === "scale" && (
          <div className="space-y-6">
            <div className="px-4">
              <Slider
                value={sliderValue}
                onValueChange={handleSliderChange}
                max={question.options.max}
                min={question.options.min}
                step={1}
                className="w-full"
              />
            </div>

            {/* Scale Labels */}
            <div className="flex justify-between text-sm text-muted-foreground px-2">
              {question.options.labels.map((label: string, index: number) => (
                <span
                  key={index}
                  className={`text-center flex-1 ${sliderValue[0] === index + 1 ? "text-primary font-medium" : ""}`}
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Current Selection */}
            <div className="text-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {sliderValue[0]} / {question.options.max}
              </Badge>
            </div>
          </div>
        )}

        {question.type === "multiple_choice" && (
          <div className="grid gap-3">
            {question.options.options.map((option: string, index: number) => (
              <Button
                key={index}
                variant={response === option ? "default" : "outline"}
                className={`justify-start text-left h-auto p-4 ${
                  response === option ? "animate-glow" : "bg-transparent"
                }`}
                onClick={() => handleMultipleChoice(option)}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      response === option ? "bg-primary border-primary" : "border-muted-foreground"
                    }`}
                  />
                  <span className="text-pretty">{option}</span>
                </div>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
