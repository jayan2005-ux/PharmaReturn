"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Gift,
  Trophy,
  Award,
  Star,
  Heart,
  Recycle,
  Shield,
  Crown,
  Download,
  Percent,
  CheckCircle,
} from "lucide-react"

interface RewardsScreenProps {
  ecoPoints: number
  onBack: () => void
  onPointsUpdate: (newPoints: number) => void
}

interface RewardItem {
  id: string
  title: string
  description: string
  cost: number
  type: "coupon" | "certificate" | "badge"
  icon: any
  available: boolean
  redeemed?: boolean
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  progress: number
  maxProgress: number
  unlocked: boolean
  points: number
}

const rewardItems: RewardItem[] = [
  {
    id: "1",
    title: "10% Pharmacy Discount",
    description: "Get 10% off your next pharmacy purchase",
    cost: 500,
    type: "coupon",
    icon: Percent,
    available: true,
  },
  {
    id: "2",
    title: "20% Pharmacy Discount",
    description: "Get 20% off your next pharmacy purchase",
    cost: 1000,
    type: "coupon",
    icon: Percent,
    available: true,
  },
  {
    id: "3",
    title: "Donation Certificate",
    description: "Official certificate for your medicine donations",
    cost: 200,
    type: "certificate",
    icon: Award,
    available: true,
  },
  {
    id: "4",
    title: "Health Hero Badge",
    description: "Special recognition for community health contributions",
    cost: 1500,
    type: "badge",
    icon: Shield,
    available: true,
  },
]

const achievements: Achievement[] = [
  {
    id: "1",
    title: "First Donation",
    description: "Complete your first medicine donation",
    icon: Heart,
    progress: 1,
    maxProgress: 1,
    unlocked: true,
    points: 100,
  },
  {
    id: "2",
    title: "Eco Warrior",
    description: "Safely dispose 10 expired medicines",
    icon: Recycle,
    progress: 3,
    maxProgress: 10,
    unlocked: false,
    points: 250,
  },
  {
    id: "3",
    title: "Health Saver",
    description: "Donate 25 medicines to help others",
    icon: Star,
    progress: 5,
    maxProgress: 25,
    unlocked: false,
    points: 500,
  },
  {
    id: "4",
    title: "Community Champion",
    description: "Earn 5000 eco-points through various activities",
    icon: Crown,
    progress: 1250,
    maxProgress: 5000,
    unlocked: false,
    points: 1000,
  },
]

export function RewardsScreen({ ecoPoints, onBack, onPointsUpdate }: RewardsScreenProps) {
  const [activeTab, setActiveTab] = useState<"rewards" | "achievements">("rewards")
  const [redeemedItems, setRedeemedItems] = useState<string[]>([])

  const handleRedeem = (item: RewardItem) => {
    if (ecoPoints >= item.cost && !redeemedItems.includes(item.id)) {
      onPointsUpdate(ecoPoints - item.cost)
      setRedeemedItems([...redeemedItems, item.id])
    }
  }

  const unlockedAchievements = achievements.filter((a) => a.unlocked)
  const totalEarnedFromAchievements = unlockedAchievements.reduce((sum, a) => sum + a.points, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      {/* Header */}
      <div className="bg-accent text-accent-foreground p-6">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-accent-foreground hover:bg-accent-foreground/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Rewards & Achievements</h1>
            <p className="text-accent-foreground/80 text-sm">Redeem points and track your progress</p>
          </div>
        </div>

        {/* Points Balance */}
        <Card className="bg-accent-foreground/10 border-accent-foreground/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-accent-foreground/80 text-sm">Available Eco-Points</p>
                <p className="text-3xl font-bold text-accent-foreground">{ecoPoints.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-accent-foreground/80 text-sm">Lifetime Earned</p>
                <p className="text-lg font-bold text-accent-foreground">
                  {(ecoPoints + totalEarnedFromAchievements).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="px-6 py-4 bg-accent">
        <div className="flex gap-2">
          <Button
            variant={activeTab === "rewards" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("rewards")}
            className={
              activeTab === "rewards"
                ? "bg-accent-foreground text-accent"
                : "text-accent-foreground hover:bg-accent-foreground/20"
            }
          >
            <Gift className="w-4 h-4 mr-2" />
            Rewards
          </Button>
          <Button
            variant={activeTab === "achievements" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("achievements")}
            className={
              activeTab === "achievements"
                ? "bg-accent-foreground text-accent"
                : "text-accent-foreground hover:bg-accent-foreground/20"
            }
          >
            <Trophy className="w-4 h-4 mr-2" />
            Achievements
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === "rewards" ? (
          <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2">Redeem Your Points</h2>
              <p className="text-muted-foreground text-sm">
                Use your eco-points to unlock exclusive rewards and benefits
              </p>
            </div>

            {rewardItems.map((item) => {
              const Icon = item.icon
              const isRedeemed = redeemedItems.includes(item.id)
              const canAfford = ecoPoints >= item.cost

              return (
                <Card key={item.id} className="border-0 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          item.type === "coupon"
                            ? "bg-primary/10"
                            : item.type === "certificate"
                              ? "bg-chart-4/10"
                              : "bg-accent/10"
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 ${
                            item.type === "coupon"
                              ? "text-primary"
                              : item.type === "certificate"
                                ? "text-chart-4"
                                : "text-accent"
                          }`}
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium">{item.title}</h3>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                          <Badge variant="outline" className="ml-2">
                            {item.cost.toLocaleString()} pts
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2">
                          {isRedeemed ? (
                            <Button size="sm" disabled className="bg-primary/10 text-primary">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Redeemed
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => handleRedeem(item)}
                              disabled={!canAfford}
                              className={canAfford ? "" : "opacity-50"}
                            >
                              {item.type === "certificate" ? (
                                <>
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </>
                              ) : (
                                <>
                                  <Gift className="w-4 h-4 mr-2" />
                                  Redeem
                                </>
                              )}
                            </Button>
                          )}

                          {item.type === "coupon" && (
                            <Badge variant="secondary" className="text-xs">
                              Valid 30 days
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-2">Your Achievements</h2>
              <p className="text-muted-foreground text-sm">Track your progress and unlock special badges</p>
            </div>

            {achievements.map((achievement) => {
              const Icon = achievement.icon
              const progressPercentage = (achievement.progress / achievement.maxProgress) * 100

              return (
                <Card
                  key={achievement.id}
                  className={`border-0 shadow-sm ${achievement.unlocked ? "bg-primary/5 border-primary/20" : ""}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          achievement.unlocked ? "bg-primary/20" : "bg-muted"
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 ${achievement.unlocked ? "text-primary" : "text-muted-foreground"}`}
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-medium">{achievement.title}</h3>
                              {achievement.unlocked && (
                                <Badge className="bg-primary/10 text-primary border-primary/20">Unlocked</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          </div>
                          <Badge variant="outline">+{achievement.points} pts</Badge>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="font-medium">
                              {achievement.progress} / {achievement.maxProgress}
                            </span>
                          </div>
                          <Progress value={progressPercentage} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
