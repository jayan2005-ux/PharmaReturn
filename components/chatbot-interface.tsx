"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send, Bot, User, Pill, Recycle, MapPin, AlertTriangle, X } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

interface ChatbotInterfaceProps {
  onClose: () => void
  userType: "user" | "pharmacy"
}

const quickQuestions = [
  {
    id: "disposal",
    question: "How do I dispose expired syrups?",
    icon: Recycle,
    category: "disposal",
  },
  {
    id: "donation",
    question: "Can I donate opened medicine strips?",
    icon: Pill,
    category: "donation",
  },
  {
    id: "location",
    question: "Which nearby NGO is active today?",
    icon: MapPin,
    category: "location",
  },
  {
    id: "safety",
    question: "Is it safe to take expired vitamins?",
    icon: AlertTriangle,
    category: "safety",
  },
]

const botResponses: Record<string, string> = {
  disposal: `For expired syrups and liquid medicines:

1. **Never pour down the drain** - This can contaminate water systems
2. **Keep in original container** - Don't transfer to other bottles
3. **Remove personal labels** - Scratch out your name and details
4. **Take to authorized locations**:
   - Local pharmacies with disposal programs
   - Hospital disposal bins
   - Community disposal events

**Nearby disposal locations:**
• City Pharmacy (0.5 km) - Accepts all liquid medicines
• General Hospital (1.8 km) - 24/7 disposal bin available

Would you like directions to any of these locations?`,

  donation: `Great question! Here are the donation guidelines for opened medicine strips:

**✅ CAN DONATE:**
• Unopened blister packs (even if outer box is opened)
• Individual strips that are intact and sealed
• Medicines with at least 6 months until expiry
• Original packaging with clear labeling

**❌ CANNOT DONATE:**
• Loose tablets removed from strips
• Damaged or torn blister packs
• Medicines stored improperly (exposed to heat/moisture)
• Controlled substances or prescription-only medicines

**Before donating:**
1. Check expiry dates carefully
2. Ensure strips are completely sealed
3. Keep original packaging and labels
4. Contact the receiving organization first

Would you like help finding nearby donation centers?`,

  location: `Here are the active NGOs and pharmacies accepting donations today:

**🟢 ACTIVE TODAY:**

**HealthCare NGO** (0.8 km away)
• Open: 9:00 AM - 6:00 PM
• Accepts: Tablets, capsules, syrups
• Contact: +1 234-567-8900
• Status: Currently accepting donations

**Community Health Center** (2.1 km away)
• Open: 24/7
• Accepts: All medicine types
• Contact: +1 234-567-8902
• Status: High demand for pain relief medicines

**MediCare Pharmacy** (1.2 km away)
• Open: 8:00 AM - 10:00 PM
• Accepts: Tablets, capsules only
• Contact: +1 234-567-8901
• Status: Accepting donations until 8:00 PM

Would you like me to help you schedule a donation with any of these locations?`,

  safety: `⚠️ **Important Safety Information:**

**Expired vitamins are generally less effective rather than dangerous, but:**

**Water-soluble vitamins** (B, C):
• Usually safe but lose potency
• May be 50-80% less effective after expiry

**Fat-soluble vitamins** (A, D, E, K):
• Can become rancid and potentially harmful
• **Not recommended** after expiry date

**General guidelines:**
• Check for changes in color, smell, or texture
• Tablets that are crumbling or discolored should be discarded
• Gummy vitamins expire faster and can harbor bacteria

**Safer alternatives:**
• Purchase smaller quantities to use before expiry
• Store in cool, dry places
• Consider donating unexpired vitamins instead

**When in doubt, dispose safely!** Would you like guidance on safe disposal methods?`,

  default: `I'm here to help with medicine-related questions! I can provide guidance on:

🔹 **Safe disposal** of expired medicines
🔹 **Donation guidelines** and eligibility
🔹 **Nearby locations** for donations and disposal
🔹 **General safety** information about medicines
🔹 **Storage tips** to extend medicine life

Please ask me anything about medicine management, and I'll provide safe, evidence-based guidance. What would you like to know?`,
}

export function ChatbotInterface({ onClose, userType }: ChatbotInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: `Hello! I'm your PharmaReturn Health Assistant. I can help you with medicine disposal, donation guidelines, and safety questions. How can I assist you today?`,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("dispose") || lowerMessage.includes("disposal") || lowerMessage.includes("syrup")) {
      return botResponses.disposal
    }
    if (lowerMessage.includes("donate") || lowerMessage.includes("donation") || lowerMessage.includes("opened")) {
      return botResponses.donation
    }
    if (lowerMessage.includes("ngo") || lowerMessage.includes("location") || lowerMessage.includes("nearby")) {
      return botResponses.location
    }
    if (lowerMessage.includes("expired") || lowerMessage.includes("safe") || lowerMessage.includes("vitamin")) {
      return botResponses.safety
    }

    return botResponses.default
  }

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: message,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: generateBotResponse(message),
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md h-[600px] border-0 shadow-xl flex flex-col">
        <CardHeader className="pb-4 bg-accent text-accent-foreground rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-foreground/20 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <CardTitle className="text-lg">Health Assistant</CardTitle>
                <p className="text-accent-foreground/80 text-sm">Powered by AI</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-accent-foreground">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : ""}`}>
                {message.type === "bot" && (
                  <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-accent" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground ml-auto"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>
                  <div
                    className={`text-xs mt-2 opacity-70 ${
                      message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground/70"
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
                {message.type === "user" && (
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-accent" />
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="p-4 border-t bg-muted/30">
              <p className="text-sm text-muted-foreground mb-3">Quick questions:</p>
              <div className="grid grid-cols-2 gap-2">
                {quickQuestions.map((q) => {
                  const Icon = q.icon
                  return (
                    <Button
                      key={q.id}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuestion(q.question)}
                      className="h-auto p-2 text-xs justify-start"
                    >
                      <Icon className="w-3 h-3 mr-1 flex-shrink-0" />
                      <span className="truncate">{q.question}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about medicine disposal, donations..."
                className="flex-1"
                disabled={isTyping}
              />
              <Button onClick={() => handleSendMessage(inputValue)} disabled={!inputValue.trim() || isTyping} size="sm">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
