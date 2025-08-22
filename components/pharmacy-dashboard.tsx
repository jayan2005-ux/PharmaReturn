"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  Calendar,
  Users,
  ChevronRight,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react"
import { ChatbotInterface } from "@/components/chatbot-interface"

interface DonationRequest {
  id: string
  donorName: string
  medicineName: string
  quantity: number
  expiryDate: string
  batchNo: string
  requestDate: string
  status: "pending" | "approved" | "rejected"
  donorLocation: string
  donorPhone: string
  daysUntilExpiry: number
}

interface AcceptedMedicine {
  id: string
  name: string
  quantity: number
  expiryDate: string
  batchNo: string
  acceptedDate: string
  donorName: string
  daysUntilExpiry: number
  status: "safe" | "warning" | "expired"
}

const mockDonationRequests: DonationRequest[] = [
  {
    id: "1",
    donorName: "Sarah Johnson",
    medicineName: "Paracetamol 500mg",
    quantity: 20,
    expiryDate: "2024-12-15",
    batchNo: "PCM001",
    requestDate: "2024-08-15",
    status: "pending",
    donorLocation: "Downtown, 2.1 km away",
    donorPhone: "+1 234-567-8900",
    daysUntilExpiry: 45,
  },
  {
    id: "2",
    donorName: "Michael Chen",
    medicineName: "Vitamin D3 Tablets",
    quantity: 30,
    expiryDate: "2025-01-20",
    batchNo: "VIT003",
    requestDate: "2024-08-14",
    status: "pending",
    donorLocation: "Suburb, 3.5 km away",
    donorPhone: "+1 234-567-8901",
    daysUntilExpiry: 90,
  },
  {
    id: "3",
    donorName: "Emma Wilson",
    medicineName: "Antibiotics",
    quantity: 15,
    expiryDate: "2024-11-30",
    batchNo: "ANT007",
    requestDate: "2024-08-13",
    status: "approved",
    donorLocation: "City Center, 1.8 km away",
    donorPhone: "+1 234-567-8902",
    daysUntilExpiry: 30,
  },
]

const mockAcceptedMedicines: AcceptedMedicine[] = [
  {
    id: "1",
    name: "Aspirin 100mg",
    quantity: 50,
    expiryDate: "2025-03-15",
    batchNo: "ASP001",
    acceptedDate: "2024-08-10",
    donorName: "John Smith",
    daysUntilExpiry: 120,
    status: "safe",
  },
  {
    id: "2",
    name: "Cough Syrup",
    quantity: 8,
    expiryDate: "2024-10-20",
    batchNo: "CS005",
    acceptedDate: "2024-08-08",
    donorName: "Lisa Brown",
    daysUntilExpiry: 25,
    status: "warning",
  },
]

export function PharmacyDashboard() {
  const [currentView, setCurrentView] = useState<"dashboard" | "requests" | "inventory" | "reports">("dashboard")
  const [donationRequests, setDonationRequests] = useState<DonationRequest[]>(mockDonationRequests)
  const [acceptedMedicines, setAcceptedMedicines] = useState<AcceptedMedicine[]>(mockAcceptedMedicines)
  const [showChatbot, setShowChatbot] = useState(false)

  const pendingRequests = donationRequests.filter((r) => r.status === "pending").length
  const totalAccepted = acceptedMedicines.length
  const expiringSoon = acceptedMedicines.filter((m) => m.status === "warning").length
  const totalDonationsThisMonth = 12

  const handleRequestAction = (requestId: string, action: "approve" | "reject") => {
    setDonationRequests(
      donationRequests.map((request) =>
        request.id === requestId ? { ...request, status: action === "approve" ? "approved" : "rejected" } : request,
      ),
    )

    if (action === "approve") {
      const request = donationRequests.find((r) => r.id === requestId)
      if (request) {
        const newMedicine: AcceptedMedicine = {
          id: Date.now().toString(),
          name: request.medicineName,
          quantity: request.quantity,
          expiryDate: request.expiryDate,
          batchNo: request.batchNo,
          acceptedDate: new Date().toISOString().split("T")[0],
          donorName: request.donorName,
          daysUntilExpiry: request.daysUntilExpiry,
          status: request.daysUntilExpiry > 30 ? "safe" : "warning",
        }
        setAcceptedMedicines([...acceptedMedicines, newMedicine])
      }
    }
  }

  if (currentView === "requests") {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
          <div className="bg-primary text-primary-foreground p-6">
            <div className="flex items-center gap-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentView("dashboard")}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Donation Requests</h1>
                <p className="text-primary-foreground/80 text-sm">Review and manage incoming donations</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {donationRequests.map((request) => (
              <Card key={request.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{request.medicineName}</h3>
                        <Badge
                          variant={
                            request.status === "pending"
                              ? "outline"
                              : request.status === "approved"
                                ? "default"
                                : "destructive"
                          }
                          className={
                            request.status === "pending"
                              ? "bg-chart-4/10 text-chart-4 border-chart-4/20"
                              : request.status === "approved"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-destructive/10 text-destructive border-destructive/20"
                          }
                        >
                          {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                        <div>
                          <p>Donor: {request.donorName}</p>
                          <p>Quantity: {request.quantity}</p>
                          <p>Batch: {request.batchNo}</p>
                        </div>
                        <div>
                          <p>Expires: {request.expiryDate}</p>
                          <p>Requested: {request.requestDate}</p>
                          <p>Days left: {request.daysUntilExpiry}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {request.donorLocation}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          Contact
                        </div>
                      </div>
                    </div>
                  </div>

                  {request.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleRequestAction(request.id, "approve")} className="flex-1">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRequestAction(request.id, "reject")}
                        className="flex-1"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <Button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType="pharmacy" />}
      </>
    )
  }

  if (currentView === "inventory") {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
          <div className="bg-primary text-primary-foreground p-6">
            <div className="flex items-center gap-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentView("dashboard")}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Medicine Inventory</h1>
                <p className="text-primary-foreground/80 text-sm">Accepted donations and current stock</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {acceptedMedicines.map((medicine) => (
              <Card key={medicine.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium">{medicine.name}</h3>
                        <Badge
                          className={
                            medicine.status === "safe"
                              ? "bg-primary/10 text-primary border-primary/20"
                              : medicine.status === "warning"
                                ? "bg-chart-4/10 text-chart-4 border-chart-4/20"
                                : "bg-destructive/10 text-destructive border-destructive/20"
                          }
                        >
                          {medicine.status === "safe"
                            ? "Safe"
                            : medicine.status === "warning"
                              ? "Expiring Soon"
                              : "Expired"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>
                          <p>Quantity: {medicine.quantity}</p>
                          <p>Batch: {medicine.batchNo}</p>
                          <p>Donor: {medicine.donorName}</p>
                        </div>
                        <div>
                          <p>Expires: {medicine.expiryDate}</p>
                          <p>Accepted: {medicine.acceptedDate}</p>
                          <p>Days left: {medicine.daysUntilExpiry}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <Button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType="pharmacy" />}
      </>
    )
  }

  if (currentView === "reports") {
    return (
      <>
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
          <div className="bg-primary text-primary-foreground p-6">
            <div className="flex items-center gap-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentView("dashboard")}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ChevronRight className="w-4 h-4 rotate-180" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">Reports & Analytics</h1>
                <p className="text-primary-foreground/80 text-sm">Track your donation impact</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-2xl font-bold text-primary">{totalDonationsThisMonth}</p>
                  <p className="text-xs text-muted-foreground">Donations This Month</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-2xl font-bold text-accent">8</p>
                  <p className="text-xs text-muted-foreground">Active Donors</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Monthly Impact Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Medicines Received</span>
                  <span className="font-medium">156 units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Safe Disposals Facilitated</span>
                  <span className="font-medium">23 units</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Community Members Helped</span>
                  <span className="font-medium">45 people</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Environmental Impact</span>
                  <span className="font-medium text-primary">2.3 kg waste prevented</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Top Medicine Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Pain Relief", count: 45, percentage: 35 },
                  { name: "Vitamins & Supplements", count: 32, percentage: 25 },
                  { name: "Antibiotics", count: 28, percentage: 22 },
                  { name: "Cold & Flu", count: 23, percentage: 18 },
                ].map((category) => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{category.name}</span>
                      <span className="text-muted-foreground">{category.count} units</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
        <Button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
          size="lg"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
        {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType="pharmacy" />}
      </>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-6 pb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">HealthCare NGO Dashboard</h1>
              <p className="text-primary-foreground/80">Managing community medicine donations</p>
            </div>
            <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 -mt-4">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-chart-4/20 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-chart-4">{pendingRequests}</p>
                    <p className="text-xs text-muted-foreground">Pending Requests</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Package className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">{totalAccepted}</p>
                    <p className="text-xs text-muted-foreground">In Inventory</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Requests Section */}
          <Card className="mb-6 border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Pending Requests</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setCurrentView("requests")} className="text-primary">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {donationRequests
                .filter((r) => r.status === "pending")
                .slice(0, 3)
                .map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{request.medicineName}</p>
                      <p className="text-xs text-muted-foreground">
                        From {request.donorName} • Qty: {request.quantity}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleRequestAction(request.id, "approve")}>
                        <CheckCircle className="w-3 h-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleRequestAction(request.id, "reject")}>
                        <XCircle className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Button variant="outline" className="h-12 bg-card" onClick={() => setCurrentView("inventory")}>
              <Package className="w-4 h-4 mr-2" />
              View Inventory
            </Button>
            <Button variant="outline" className="h-12 bg-card" onClick={() => setCurrentView("reports")}>
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </Button>
          </div>

          {/* Recent Activity */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-2">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Approved donation from Emma Wilson</p>
                  <p className="text-xs text-muted-foreground">Antibiotics • 2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">New donation request received</p>
                  <p className="text-xs text-muted-foreground">Paracetamol from Sarah Johnson • 4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-2">
                <div className="w-8 h-8 bg-chart-4/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-chart-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Medicine expiring soon alert</p>
                  <p className="text-xs text-muted-foreground">Cough Syrup expires in 25 days • 6 hours ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Button
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-40"
        size="lg"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
      {showChatbot && <ChatbotInterface onClose={() => setShowChatbot(false)} userType="pharmacy" />}
    </>
  )
}
