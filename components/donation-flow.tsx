"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Clock, Phone, Star, CheckCircle, Gift } from "lucide-react"

interface Medicine {
  id: string
  name: string
  expiryDate: string
  quantity: number
  batchNo?: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

interface DonationFlowProps {
  medicine: Medicine
  onBack: () => void
  onComplete: (ecoPoints: number) => void
}

interface DonationCenter {
  id: string
  name: string
  type: "NGO" | "Pharmacy"
  distance: string
  rating: number
  address: string
  phone: string
  acceptsType: string[]
  openHours: string
}

const mockDonationCenters: DonationCenter[] = [
  {
    id: "1",
    name: "HealthCare NGO",
    type: "NGO",
    distance: "0.8 km",
    rating: 4.8,
    address: "123 Main Street, Downtown",
    phone: "+1 234-567-8900",
    acceptsType: ["Tablets", "Capsules", "Syrups"],
    openHours: "9:00 AM - 6:00 PM",
  },
  {
    id: "2",
    name: "MediCare Pharmacy",
    type: "Pharmacy",
    distance: "1.2 km",
    rating: 4.6,
    address: "456 Health Avenue, City Center",
    phone: "+1 234-567-8901",
    acceptsType: ["Tablets", "Capsules"],
    openHours: "8:00 AM - 10:00 PM",
  },
  {
    id: "3",
    name: "Community Health Center",
    type: "NGO",
    distance: "2.1 km",
    rating: 4.9,
    address: "789 Wellness Road, Suburb",
    phone: "+1 234-567-8902",
    acceptsType: ["All Types"],
    openHours: "24/7",
  },
]

export function DonationFlow({ medicine, onBack, onComplete }: DonationFlowProps) {
  const [step, setStep] = useState<"select" | "schedule" | "confirm">("select")
  const [selectedCenter, setSelectedCenter] = useState<DonationCenter | null>(null)
  const [scheduleType, setScheduleType] = useState<"dropoff" | "pickup" | null>(null)

  const handleCenterSelect = (center: DonationCenter) => {
    setSelectedCenter(center)
    setStep("schedule")
  }

  const handleSchedule = (type: "dropoff" | "pickup") => {
    setScheduleType(type)
    setStep("confirm")
  }

  const handleConfirm = () => {
    // Calculate eco-points based on medicine value
    const ecoPoints = medicine.quantity * 10
    onComplete(ecoPoints)
  }

  if (step === "confirm") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="bg-primary text-primary-foreground p-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep("schedule")}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-bold">Confirm Donation</h1>
          </div>
        </div>

        <div className="p-6">
          <Card className="mb-6 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold mb-2">Donation Scheduled!</h2>
              <p className="text-muted-foreground mb-4">
                Your {medicine.name} donation has been scheduled with {selectedCenter?.name}
              </p>

              <div className="bg-accent/10 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-accent" />
                  <span className="font-medium">Eco-Points Earned</span>
                </div>
                <p className="text-2xl font-bold text-accent">+{medicine.quantity * 10}</p>
              </div>

              <div className="text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Medicine:</span>
                  <span className="font-medium">{medicine.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{medicine.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Donation Center:</span>
                  <span className="font-medium">{selectedCenter?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method:</span>
                  <span className="font-medium capitalize">{scheduleType}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button onClick={handleConfirm} className="w-full" size="lg">
              Complete Donation
            </Button>
            <Button variant="outline" onClick={() => setStep("schedule")} className="w-full">
              Modify Schedule
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (step === "schedule" && selectedCenter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="bg-primary text-primary-foreground p-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep("select")}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-bold">Schedule Donation</h1>
          </div>
        </div>

        <div className="p-6">
          <Card className="mb-6 border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{selectedCenter.name}</CardTitle>
              <CardDescription>{selectedCenter.address}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {selectedCenter.distance}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedCenter.openHours}
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  Call
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6 border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Medicine Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{medicine.name}</p>
                  <p className="text-sm text-muted-foreground">Quantity: {medicine.quantity}</p>
                  <p className="text-sm text-muted-foreground">Expires: {medicine.expiryDate}</p>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20">Suitable for Donation</Badge>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <h3 className="font-medium mb-3">Choose Delivery Method</h3>

            <Button
              variant="outline"
              onClick={() => handleSchedule("dropoff")}
              className="w-full h-auto p-4 justify-start"
            >
              <div className="text-left">
                <div className="font-medium">Drop-off at Center</div>
                <div className="text-sm text-muted-foreground">Visit the donation center directly</div>
              </div>
            </Button>

            <Button
              variant="outline"
              onClick={() => handleSchedule("pickup")}
              className="w-full h-auto p-4 justify-start"
            >
              <div className="text-left">
                <div className="font-medium">Schedule Pickup</div>
                <div className="text-sm text-muted-foreground">Request pickup from your location</div>
              </div>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <div className="bg-primary text-primary-foreground p-6">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-primary-foreground hover:bg-primary-foreground/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Donate Medicine</h1>
            <p className="text-primary-foreground/80 text-sm">Find nearby donation centers</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Card className="mb-6 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Medicine to Donate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{medicine.name}</p>
                <p className="text-sm text-muted-foreground">Quantity: {medicine.quantity}</p>
                <p className="text-sm text-muted-foreground">Expires: {medicine.expiryDate}</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20">
                {medicine.daysUntilExpiry > 30 ? "Excellent" : "Good"} for Donation
              </Badge>
            </div>
          </CardContent>
        </Card>

        <h3 className="font-medium mb-4">Nearby Donation Centers</h3>

        <div className="space-y-3">
          {mockDonationCenters.map((center) => (
            <Card key={center.id} className="border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4" onClick={() => handleCenterSelect(center)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{center.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {center.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{center.address}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {center.distance}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current text-yellow-500" />
                        {center.rating}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {center.openHours}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">Accepts: {center.acceptsType.join(", ")}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
