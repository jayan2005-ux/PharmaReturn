"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Pill, Calendar, Gift, Recycle, ChevronRight, MessageCircle } from "lucide-react"
import { AddMedicineModal } from "@/components/add-medicine-modal"
import { MedicineList } from "@/components/medicine-list"
import { DonationFlow } from "@/components/donation-flow"
import { DisposalFlow } from "@/components/disposal-flow"
import { RewardsScreen } from "@/components/rewards-screen"
import { PharmacyDashboard } from "@/components/pharmacy-dashboard"
import { ChatbotInterface } from "@/components/chatbot-interface"

interface Medicine {
  id: string
  name: string
  expiryDate: string
  quantity: number
  batchNo?: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

// Mock data for demonstration
const mockMedicines: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    expiryDate: "2024-12-15",
    quantity: 20,
    batchNo: "PCM001",
    daysUntilExpiry: 45,
    status: "safe",
  },
  {
    id: "2",
    name: "Vitamin D3 Tablets",
    expiryDate: "2024-09-30",
    quantity: 15,
    batchNo: "VIT003",
    daysUntilExpiry: 15,
    status: "warning",
  },
  {
    id: "3",
    name: "Cough Syrup",
    expiryDate: "2024-08-20",
    quantity: 1,
    batchNo: "CS007",
    daysUntilExpiry: -5,
    status: "expired",
  },
]

interface UserDashboardProps {
  userType: "user" | "pharmacy"
}

export function UserDashboard({ userType }: UserDashboardProps) {
  const [medicines, setMedicines] = useState<Medicine[]>(mockMedicines)
  const [showAddMedicine, setShowAddMedicine] = useState(false)
  const [currentView, setCurrentView] = useState<"dashboard" | "inventory" | "donate" | "dispose" | "rewards" | "chat">(
    "dashboard",
  )
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [ecoPoints, setEcoPoints] = useState(1250)
  const [showChatbot, setShowChatbot] = useState(false)

  if (userType === "pharmacy") {
    return (
      <>
        <PharmacyDashboard />
        <Button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType={userType} />}
      </>
    )
  }

  if (currentView === "chat") {
    return <ChatbotInterface onClose={() => setCurrentView("dashboard")} userType={userType} />
  }

  if (currentView === "rewards") {
    return (
      <RewardsScreen
        ecoPoints={ecoPoints}
        onBack={() => setCurrentView("dashboard")}
        onPointsUpdate={(newPoints) => setEcoPoints(newPoints)}
      />
    )
  }

  if (currentView === "inventory") {
    return (
      <MedicineList
        medicines={medicines}
        onBack={() => setCurrentView("dashboard")}
        onAddMedicine={() => setShowAddMedicine(true)}
        onDonate={(medicine) => {
          setSelectedMedicine(medicine)
          setCurrentView("donate")
        }}
        onDispose={(medicine) => {
          setSelectedMedicine(medicine)
          setCurrentView("dispose")
        }}
      />
    )
  }

  if (currentView === "donate" && selectedMedicine) {
    return (
      <DonationFlow
        medicine={selectedMedicine}
        onBack={() => {
          setCurrentView("inventory")
          setSelectedMedicine(null)
        }}
        onComplete={(points) => {
          // Remove medicine from inventory and add eco-points
          setMedicines(medicines.filter((m) => m.id !== selectedMedicine.id))
          setEcoPoints(ecoPoints + points)
          setCurrentView("dashboard")
          setSelectedMedicine(null)
        }}
      />
    )
  }

  if (currentView === "dispose" && selectedMedicine) {
    return (
      <DisposalFlow
        medicine={selectedMedicine}
        onBack={() => {
          setCurrentView("inventory")
          setSelectedMedicine(null)
        }}
        onComplete={(points) => {
          // Remove medicine from inventory and add eco-points
          setMedicines(medicines.filter((m) => m.id !== selectedMedicine.id))
          setEcoPoints(ecoPoints + points)
          setCurrentView("dashboard")
          setSelectedMedicine(null)
        }}
      />
    )
  }

  const expiringSoon = medicines.filter((m) => m.status === "warning").length
  const expired = medicines.filter((m) => m.status === "expired").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Hi Jayan 👋</h1>
            <p className="text-primary-foreground/80">Welcome back to PharmaReturn</p>
          </div>
          <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <Pill className="w-5 h-5" />
          </div>
        </div>

        {/* Eco Points */}
        <Card
          className="bg-primary-foreground/10 border-primary-foreground/20 cursor-pointer hover:bg-primary-foreground/15 transition-colors"
          onClick={() => setCurrentView("rewards")}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-foreground/80 text-sm">Eco-Points Balance</p>
                <p className="text-2xl font-bold text-primary-foreground">{ecoPoints.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-8 h-8 text-primary-foreground/60" />
                <ChevronRight className="w-4 h-4 text-primary-foreground/60" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="p-6 -mt-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-chart-4/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-chart-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-chart-4">{expiringSoon}</p>
                  <p className="text-xs text-muted-foreground">Expiring Soon</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center">
                  <Pill className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-destructive">{expired}</p>
                  <p className="text-xs text-muted-foreground">Expired</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* My Medicines Section */}
        <Card className="mb-6 border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Medicines</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setCurrentView("inventory")} className="text-primary">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {medicines.slice(0, 3).map((medicine) => (
              <div key={medicine.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{medicine.name}</p>
                  <p className="text-xs text-muted-foreground">Expires: {medicine.expiryDate}</p>
                </div>
                <Badge
                  variant={
                    medicine.status === "safe" ? "secondary" : medicine.status === "warning" ? "outline" : "destructive"
                  }
                  className={
                    medicine.status === "safe"
                      ? "bg-primary/10 text-primary border-primary/20"
                      : medicine.status === "warning"
                        ? "bg-chart-4/10 text-chart-4 border-chart-4/20"
                        : "bg-destructive/10 text-destructive border-destructive/20"
                  }
                >
                  {medicine.status === "safe" ? "Safe" : medicine.status === "warning" ? "Soon" : "Expired"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={() => setShowAddMedicine(true)} className="w-full h-14 text-base" size="lg">
            <Plus className="w-5 h-5 mr-2" />
            Add Medicine
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12 bg-card" onClick={() => setCurrentView("inventory")}>
              <Gift className="w-4 h-4 mr-2" />
              Donate
            </Button>
            <Button variant="outline" className="h-12 bg-card" onClick={() => setCurrentView("inventory")}>
              <Recycle className="w-4 h-4 mr-2" />
              Dispose
            </Button>
          </div>

          <Button variant="outline" className="w-full h-12 bg-card" onClick={() => setCurrentView("rewards")}>
            <Gift className="w-4 h-4 mr-2" />
            View Rewards & Badges
          </Button>

          <Button variant="outline" className="w-full h-12 bg-card" onClick={() => setCurrentView("chat")}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Ask Health Assistant
          </Button>
        </div>
      </div>

      {/* Add Medicine Modal */}
      {showAddMedicine && (
        <AddMedicineModal
          onClose={() => setShowAddMedicine(false)}
          onAdd={(medicine) => {
            setMedicines([...medicines, { ...medicine, id: Date.now().toString() }])
            setShowAddMedicine(false)
          }}
        />
      )}

      {!showChatbot && currentView === "dashboard" && (
        <Button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType={userType} />}
    </div>
  )
}
