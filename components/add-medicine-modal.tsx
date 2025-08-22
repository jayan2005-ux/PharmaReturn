"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Edit3, X, Check } from "lucide-react"

interface Medicine {
  name: string
  expiryDate: string
  quantity: number
  batchNo?: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

interface AddMedicineModalProps {
  onClose: () => void
  onAdd: (medicine: Medicine) => void
}

export function AddMedicineModal({ onClose, onAdd }: AddMedicineModalProps) {
  const [method, setMethod] = useState<"scan" | "manual" | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    expiryDate: "",
    quantity: "",
    batchNo: "",
  })

  const calculateDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const diffTime = expiry.getTime() - today.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const getStatus = (days: number): "safe" | "warning" | "expired" => {
    if (days < 0) return "expired"
    if (days <= 30) return "warning"
    return "safe"
  }

  const handleSubmit = () => {
    if (!formData.name || !formData.expiryDate || !formData.quantity) return

    const daysUntilExpiry = calculateDaysUntilExpiry(formData.expiryDate)
    const medicine: Medicine = {
      name: formData.name,
      expiryDate: formData.expiryDate,
      quantity: Number.parseInt(formData.quantity),
      batchNo: formData.batchNo,
      daysUntilExpiry,
      status: getStatus(daysUntilExpiry),
    }

    onAdd(medicine)
  }

  const handleScan = () => {
    // Simulate OCR extraction
    setTimeout(() => {
      setFormData({
        name: "Amoxicillin 250mg",
        expiryDate: "2025-03-15",
        quantity: "30",
        batchNo: "AMX2024001",
      })
      setMethod("manual") // Switch to manual form with pre-filled data
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle>Add Medicine</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <CardDescription>
            {!method
              ? "Choose how to add your medicine"
              : method === "scan"
                ? "Position medicine strip/bottle in camera view"
                : "Enter medicine details manually"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!method ? (
            <div className="space-y-3">
              <Button onClick={() => setMethod("scan")} className="w-full h-14 justify-start" variant="outline">
                <Camera className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Scan Medicine</div>
                  <div className="text-xs text-muted-foreground">Use camera to extract details</div>
                </div>
              </Button>

              <Button onClick={() => setMethod("manual")} className="w-full h-14 justify-start" variant="outline">
                <Edit3 className="w-5 h-5 mr-3" />
                <div className="text-left">
                  <div className="font-medium">Manual Entry</div>
                  <div className="text-xs text-muted-foreground">Type medicine details</div>
                </div>
              </Button>
            </div>
          ) : method === "scan" ? (
            <div className="space-y-4">
              {/* Camera View Simulation */}
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Camera view</p>
                  <p className="text-xs text-muted-foreground">Position medicine clearly</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleScan} className="flex-1">
                  <Check className="w-4 h-4 mr-2" />
                  Capture & Extract
                </Button>
                <Button variant="outline" onClick={() => setMethod(null)}>
                  Back
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medicine Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Paracetamol 500mg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="Number of tablets/bottles"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="batch">Batch Number (Optional)</Label>
                <Input
                  id="batch"
                  value={formData.batchNo}
                  onChange={(e) => setFormData({ ...formData, batchNo: e.target.value })}
                  placeholder="e.g., PCM001"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  onClick={handleSubmit}
                  className="flex-1"
                  disabled={!formData.name || !formData.expiryDate || !formData.quantity}
                >
                  Add Medicine
                </Button>
                <Button variant="outline" onClick={() => setMethod(null)}>
                  Back
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
