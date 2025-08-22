"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Search, Gift, Recycle, MoreVertical } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Medicine {
  id: string
  name: string
  expiryDate: string
  quantity: number
  batchNo?: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

interface MedicineListProps {
  medicines: Medicine[]
  onBack: () => void
  onAddMedicine: () => void
  onDonate: (medicine: Medicine) => void
  onDispose: (medicine: Medicine) => void
}

export function MedicineList({ medicines, onBack, onAddMedicine, onDonate, onDispose }: MedicineListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "safe" | "warning" | "expired">("all")

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || medicine.status === filter
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-primary/10 text-primary border-primary/20"
      case "warning":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20"
      case "expired":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return ""
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "safe":
        return "Safe"
      case "warning":
        return "Expiring Soon"
      case "expired":
        return "Expired"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-4">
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
            <h1 className="text-xl font-bold">Medicine Inventory</h1>
            <p className="text-primary-foreground/80 text-sm">{medicines.length} medicines tracked</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-primary-foreground/60" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search medicines..."
            className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-6 py-4 bg-primary">
        <div className="flex gap-2 overflow-x-auto">
          {[
            { key: "all", label: "All", count: medicines.length },
            { key: "safe", label: "Safe", count: medicines.filter((m) => m.status === "safe").length },
            { key: "warning", label: "Expiring", count: medicines.filter((m) => m.status === "warning").length },
            { key: "expired", label: "Expired", count: medicines.filter((m) => m.status === "expired").length },
          ].map((tab) => (
            <Button
              key={tab.key}
              variant={filter === tab.key ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setFilter(tab.key as any)}
              className={
                filter === tab.key
                  ? "bg-primary-foreground text-primary"
                  : "text-primary-foreground hover:bg-primary-foreground/20"
              }
            >
              {tab.label} ({tab.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Medicine List */}
      <div className="p-6 space-y-3">
        {filteredMedicines.map((medicine) => (
          <Card key={medicine.id} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-base mb-1">{medicine.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Expires: {medicine.expiryDate}</span>
                    <span>Qty: {medicine.quantity}</span>
                    {medicine.batchNo && <span>Batch: {medicine.batchNo}</span>}
                  </div>
                </div>
                <Badge className={getStatusColor(medicine.status)}>{getStatusText(medicine.status)}</Badge>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 h-8 bg-transparent"
                  onClick={() => onDonate(medicine)}
                >
                  <Gift className="w-3 h-3 mr-1" />
                  Donate
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 h-8 bg-transparent"
                  onClick={() => onDispose(medicine)}
                >
                  <Recycle className="w-3 h-3 mr-1" />
                  Dispose
                </Button>
                <Button size="sm" variant="ghost" className="px-2">
                  <MoreVertical className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredMedicines.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No medicines found</p>
            <Button onClick={onAddMedicine}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Medicine
            </Button>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      <Button onClick={onAddMedicine} className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg" size="lg">
        <Plus className="w-6 h-6" />
      </Button>
    </div>
  )
}
