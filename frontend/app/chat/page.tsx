"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Send, Loader, AlertCircle } from "lucide-react"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: Date
}

interface Service {
  name: string
  price: number
  duration: number
  description: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [suggestedServices, setSuggestedServices] = useState<Service[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  useEffect(() => {
    const welcomeMessage: Message = {
      id: "1",
      text: "Hello! 👋 Welcome to IPTV Support. Ask me about our packs, prices, or subscriptions.",
      sender: "ai",
      timestamp: new Date(),
    }
    setMessages([welcomeMessage])
    inputRef.current?.focus()
  }, [])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setError(null)
    const userMessage: Message = { id: Date.now().toString(), text: input, sender: "user", timestamp: new Date() }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:4000/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      })

      if (!response.ok) throw new Error(`Error: ${response.status}`)

      const data = await response.json()
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.aiResponse || "Sorry, I couldn't understand that.",
        sender: "ai",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])

      // Optional: show suggested services if AI returns them
      if (data.availableServices) setSuggestedServices(data.availableServices)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred"
      setError(errorMessage)
      console.error("Chat error:", err)
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(e as unknown as React.FormEvent)
    }
  }

  return (
    <div className="flex h-screen flex-col bg-slate-950">
      <header className="border-b border-slate-800 bg-slate-950 px-6 py-6 shadow-md">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-center text-2xl font-bold text-white">IPTV Support Chat</h1>
          <p className="mt-1 text-center text-xs text-slate-400">Get instant help with your IPTV packs and subscriptions</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-2.5 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.sender === "ai" && (
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AI</span>
                </div>
              )}

              <div
                className={`max-w-xs rounded-lg px-3.5 py-2.5 ${
                  message.sender === "user"
                    ? "bg-slate-700 text-white rounded-br-none"
                    : "bg-slate-100 text-slate-900 rounded-bl-none shadow-sm"
                }`}
              >
                <p className="break-words text-sm leading-normal">{message.text}</p>
                <span
                  className={`mt-1 block text-xs ${message.sender === "user" ? "text-slate-300" : "text-slate-500"}`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>

              {message.sender === "user" && (
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-slate-700 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">U</span>
                </div>
              )}
            </div>
          ))}

          {suggestedServices.length > 0 && (
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {suggestedServices.map((service) => (
                <div key={service.name} className="rounded-lg bg-slate-800 p-3 text-white shadow-md">
                  <h3 className="font-semibold">{service.name}</h3>
                  <p className="text-xs text-slate-300">{service.description}</p>
                  <p className="mt-1 text-sm font-medium">${service.price} / {service.duration} month(s)</p>
                </div>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="flex items-start gap-2.5 justify-start">
              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <div className="rounded-lg bg-slate-100 text-slate-900 rounded-bl-none px-3.5 py-2.5 shadow-sm">
                <div className="flex items-center gap-2">
                  <Loader className="h-4 w-4 animate-spin text-slate-600" />
                  <span className="text-xs font-medium">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center px-2">
              <div className="flex max-w-sm items-center gap-2.5 rounded-lg bg-red-900/15 border border-red-800/30 px-3.5 py-2.5 text-red-300">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span className="text-xs font-medium">{error}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950 px-4 py-3">
        <form onSubmit={handleSendMessage} className="mx-auto max-w-3xl">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question..."
              disabled={isLoading}
              className="flex-1 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-slate-600 focus:ring-1 focus:ring-slate-600/40 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-full bg-slate-700 hover:bg-slate-600 px-6 py-2.5 text-white transition-all focus:outline-none focus:ring-1 focus:ring-slate-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium shadow-md hover:shadow-slate-700/30"
            >
              <Send className="h-5 w-5" />
              <span className="hidden sm:inline text-sm">Send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
