"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, Pill, Heart, Recycle, Award } from "lucide-react"
import { UserDashboard } from "@/components/user-dashboard"

const onboardingSlides = [
  {
    icon: Pill,
    title: "Track Expiry Dates",
    description: "Never let medicines expire again. Get timely reminders and keep your family safe.",
    color: "bg-primary",
  },
  {
    icon: Heart,
    title: "Donate Unused Medicines",
    description: "Help others by donating unused medicines to nearby NGOs and pharmacies.",
    color: "bg-accent",
  },
  {
    icon: Recycle,
    title: "Dispose Safely",
    description: "Learn proper disposal methods and find safe disposal locations near you.",
    color: "bg-chart-4",
  },
  {
    icon: Award,
    title: "Earn Eco-Points",
    description: "Get rewarded for your eco-friendly actions with points and exclusive benefits.",
    color: "bg-chart-1",
  },
]

export function OnboardingFlow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showAuth, setShowAuth] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userType, setUserType] = useState<"user" | "pharmacy" | null>(null)

  if (isLoggedIn && userType) {
    return <UserDashboard userType={userType} />
  }

  if (showAuth) {
    return (
      <AuthScreen
        onLogin={(type) => {
          setUserType(type)
          setIsLoggedIn(true)
        }}
      />
    )
  }

  const currentSlideData = onboardingSlides[currentSlide]
  const Icon = currentSlideData.icon

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-background to-secondary">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Pill className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">PharmaReturn</h1>
        </div>
        <p className="text-sm text-muted-foreground text-center">Smart Medicine Management</p>
      </div>

      {/* Slide Content */}
      <Card className="w-full max-w-sm mb-8 border-0 shadow-lg">
        <CardHeader className="text-center pb-4">
          <div
            className={`w-16 h-16 ${currentSlideData.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
          >
            <Icon className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-xl">{currentSlideData.title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <CardDescription className="text-base leading-relaxed">{currentSlideData.description}</CardDescription>
        </CardContent>
      </Card>

      {/* Progress Indicators */}
      <div className="flex gap-2 mb-8">
        {onboardingSlides.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-colors ${index === currentSlide ? "bg-primary" : "bg-muted"}`}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="w-full max-w-sm space-y-3">
        {currentSlide < onboardingSlides.length - 1 ? (
          <Button onClick={() => setCurrentSlide(currentSlide + 1)} className="w-full" size="lg">
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={() => setShowAuth(true)} className="w-full" size="lg">
            Get Started
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}

        <Button variant="ghost" onClick={() => setShowAuth(true)} className="w-full text-muted-foreground">
          Skip
        </Button>
      </div>
    </div>
  )
}

function AuthScreen({ onLogin }: { onLogin: (type: "user" | "pharmacy") => void }) {
  const [userType, setUserType] = useState<"user" | "pharmacy" | null>(null)

  const handleLogin = () => {
    if (userType) {
      onLogin(userType)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-background to-secondary">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Pill className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">PharmaReturn</h1>
        </div>
      </div>

      <Card className="w-full max-w-sm border-0 shadow-lg">
        <CardHeader className="text-center">
          <CardTitle>Welcome!</CardTitle>
          <CardDescription>Choose your account type to get started</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* User Type Selection */}
          <div className="space-y-3">
            <Button
              variant={userType === "user" ? "default" : "outline"}
              onClick={() => setUserType("user")}
              className="w-full justify-start h-auto p-4"
            >
              <div className="text-left">
                <div className="font-medium">Household User</div>
                <div className="text-sm text-muted-foreground">Track and donate medicines</div>
              </div>
            </Button>

            <Button
              variant={userType === "pharmacy" ? "default" : "outline"}
              onClick={() => setUserType("pharmacy")}
              className="w-full justify-start h-auto p-4"
            >
              <div className="text-left">
                <div className="font-medium">Pharmacy / NGO</div>
                <div className="text-sm text-muted-foreground">Receive and manage donations</div>
              </div>
            </Button>
          </div>

          {userType && (
            <div className="space-y-3 pt-4 border-t">
              <Button className="w-full" size="lg" onClick={handleLogin}>
                Continue with Google
              </Button>
              <Button variant="outline" className="w-full bg-transparent" size="lg" onClick={handleLogin}>
                Continue with Email
              </Button>
              <Button variant="outline" className="w-full bg-transparent" size="lg" onClick={handleLogin}>
                Continue with Phone
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
