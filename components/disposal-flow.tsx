"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Clock, AlertTriangle, CheckCircle, Recycle, Info } from "lucide-react"

interface Medicine {
  id: string
  name: string
  expiryDate: string
  quantity: number
  batchNo?: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

interface DisposalFlowProps {
  medicine: Medicine
  onBack: () => void
  onComplete: (ecoPoints: number) => void
}

interface DisposalLocation {
  id: string
  name: string
  type: "Pharmacy" | "Hospital" | "Disposal Bin"
  distance: string
  address: string
  acceptsType: string[]
  openHours: string
  specialInstructions?: string
}

const mockDisposalLocations: DisposalLocation[] = [
  {
    id: "1",
    name: "City Pharmacy",
    type: "Pharmacy",
    distance: "0.5 km",
    address: "789 Main Street, Downtown",
    acceptsType: ["All Medicines"],
    openHours: "8:00 AM - 9:00 PM",
    specialInstructions: "Bring medicines in original packaging",
  },
  {
    id: "2",
    name: "General Hospital",
    type: "Hospital",
    distance: "1.8 km",
    address: "456 Hospital Road, Medical District",
    acceptsType: ["All Medicines", "Controlled Substances"],
    openHours: "24/7",
    specialInstructions: "Use disposal bin at main entrance",
  },
  {
    id: "3",
    name: "Safe Disposal Bin - Mall",
    type: "Disposal Bin",
    distance: "2.2 km",
    address: "Shopping Mall, Level 1 near Pharmacy",
    acceptsType: ["Tablets", "Capsules"],
    openHours: "Mall Hours: 10:00 AM - 10:00 PM",
  },
]

const disposalSteps = [
  {
    step: 1,
    title: "Remove Personal Information",
    description: "Scratch out or remove any personal information from medicine labels",
    icon: Info,
  },
  {
    step: 2,
    title: "Keep Original Packaging",
    description: "Keep medicines in their original containers when possible",
    icon: AlertTriangle,
  },
  {
    step: 3,
    title: "Do Not Crush or Break",
    description: "Never crush tablets or open capsules before disposal",
    icon: AlertTriangle,
  },
  {
    step: 4,
    title: "Use Designated Locations",
    description: "Only dispose at authorized collection points or pharmacies",
    icon: MapPin,
  },
]

export function DisposalFlow({ medicine, onBack, onComplete }: DisposalFlowProps) {
  const [step, setStep] = useState<"guide" | "locations" | "confirm">("guide")
  const [selectedLocation, setSelectedLocation] = useState<DisposalLocation | null>(null)

  const handleLocationSelect = (location: DisposalLocation) => {
    setSelectedLocation(location)
    setStep("confirm")
  }

  const handleConfirm = () => {
    // Calculate eco-points for safe disposal
    const ecoPoints = medicine.quantity * 5
    onComplete(ecoPoints)
  }

  if (step === "confirm" && selectedLocation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="bg-destructive text-destructive-foreground p-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep("locations")}
              className="text-destructive-foreground hover:bg-destructive-foreground/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-bold">Confirm Disposal</h1>
          </div>
        </div>

        <div className="p-6">
          <Card className="mb-6 border-0 shadow-sm">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold mb-2">Ready for Safe Disposal!</h2>
              <p className="text-muted-foreground mb-4">
                Your {medicine.name} is ready for safe disposal at {selectedLocation.name}
              </p>

              <div className="bg-accent/10 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Recycle className="w-5 h-5 text-accent" />
                  <span className="font-medium">Eco-Points Earned</span>
                </div>
                <p className="text-2xl font-bold text-accent">+{medicine.quantity * 5}</p>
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
                  <span className="text-muted-foreground">Disposal Location:</span>
                  <span className="font-medium">{selectedLocation.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Address:</span>
                  <span className="font-medium text-right">{selectedLocation.address}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedLocation.specialInstructions && (
            <Card className="mb-6 border-destructive/20 bg-destructive/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                  <div>
                    <p className="font-medium text-destructive mb-1">Important Instructions</p>
                    <p className="text-sm text-muted-foreground">{selectedLocation.specialInstructions}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            <Button onClick={handleConfirm} className="w-full" size="lg">
              Confirm Safe Disposal
            </Button>
            <Button variant="outline" onClick={() => setStep("locations")} className="w-full">
              Choose Different Location
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (step === "locations") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        <div className="bg-destructive text-destructive-foreground p-6">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStep("guide")}
              className="text-destructive-foreground hover:bg-destructive-foreground/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Disposal Locations</h1>
              <p className="text-destructive-foreground/80 text-sm">Find safe disposal points nearby</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Card className="mb-6 border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Medicine to Dispose</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{medicine.name}</p>
                  <p className="text-sm text-muted-foreground">Quantity: {medicine.quantity}</p>
                  <p className="text-sm text-muted-foreground">Expires: {medicine.expiryDate}</p>
                </div>
                <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                  {medicine.status === "expired" ? "Expired" : "Safe Disposal"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <h3 className="font-medium mb-4">Safe Disposal Locations</h3>

          <div className="space-y-3">
            {mockDisposalLocations.map((location) => (
              <Card key={location.id} className="border-0 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4" onClick={() => handleLocationSelect(location)}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{location.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {location.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{location.address}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {location.distance}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {location.openHours}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mb-2">Accepts: {location.acceptsType.join(", ")}</div>
                  {location.specialInstructions && (
                    <div className="text-xs text-destructive">Note: {location.specialInstructions}</div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <div className="bg-destructive text-destructive-foreground p-6">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-destructive-foreground hover:bg-destructive-foreground/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Safe Disposal Guide</h1>
            <p className="text-destructive-foreground/80 text-sm">Learn how to dispose medicines safely</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <Card className="mb-6 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Medicine to Dispose</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{medicine.name}</p>
                <p className="text-sm text-muted-foreground">Quantity: {medicine.quantity}</p>
                <p className="text-sm text-muted-foreground">Expires: {medicine.expiryDate}</p>
              </div>
              <Badge className="bg-destructive/10 text-destructive border-destructive/20">
                {medicine.status === "expired" ? "Expired" : "Needs Disposal"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6 border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Important Safety Notice
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Never throw medicines in regular trash or flush them down the toilet. This can harm the environment and
              pose risks to others.
            </p>
          </CardContent>
        </Card>

        <h3 className="font-medium mb-4">Safe Disposal Steps</h3>

        <div className="space-y-4 mb-6">
          {disposalSteps.map((stepItem) => {
            const Icon = stepItem.icon
            return (
              <Card key={stepItem.step} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-primary">{stepItem.step}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{stepItem.title}</h4>
                      <p className="text-sm text-muted-foreground">{stepItem.description}</p>
                    </div>
                    <Icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Button onClick={() => setStep("locations")} className="w-full" size="lg">
          Find Disposal Locations
        </Button>
      </div>
    </div>
  )
}
