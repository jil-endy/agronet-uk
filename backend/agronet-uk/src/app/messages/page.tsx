"use client"
import { useState } from "react"
import { Send, MessageSquare, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/context/data-context"

const REPLIES = [
  "Thanks for the message — I'll sort that for you! 🌱",
  "Great question! Everything's harvested to order so it's as fresh as it gets.",
  "Of course — I'll add a note to your next delivery.",
  "Lovely to hear from you! Let me check and get right back.",
]

export default function MessagesPage() {
  const { conversations, sendMessage } = useData()
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? "")
  const [draft, setDraft] = useState("")
  const [query, setQuery] = useState("")

  const active = conversations.find((c) => c.id === activeId) ?? conversations[0]
  const filtered = conversations.filter((c) => c.farmName.toLowerCase().includes(query.toLowerCase()))

  const send = () => {
    if (!draft.trim() || !active) return
    const text = draft.trim()
    setDraft("")
    sendMessage(active.id, text, "you")
    setTimeout(() => sendMessage(active.id, REPLIES[Math.floor(Math.random() * REPLIES.length)], "farm"), 900)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-2 font-playfair text-3xl font-bold text-[#2C2C2A]">Messages</h1>
      <p className="mb-8 text-[#6B7280]">Chat directly with the farms you buy from.</p>

      <div className="grid gap-0 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white lg:grid-cols-[300px_1fr]" style={{ height: "70vh" }}>
        {/* Conversation list */}
        <div className="flex flex-col border-b border-[#E5E7EB] lg:border-b-0 lg:border-r">
          <div className="border-b border-[#E5E7EB] p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search farms…" className="pl-9" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((c) => {
              const last = c.messages[c.messages.length - 1]
              return (
                <button key={c.id} onClick={() => setActiveId(c.id)}
                  className={`flex w-full items-center gap-3 border-b border-[#E5E7EB] p-3 text-left transition-colors ${c.id === active?.id ? "bg-[#1A3C2B]/5" : "hover:bg-[#FAF7F2]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.farmLogo} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#2C2C2A]">{c.farmName}</p>
                    <p className="truncate text-xs text-[#6B7280]">{last?.from === "you" ? "You: " : ""}{last?.text}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Thread */}
        {active ? (
          <div className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-[#E5E7EB] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.farmLogo} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-[#2C2C2A]">{active.farmName}</p>
                <p className="flex items-center gap-1 text-xs text-[#4A7C59]"><span className="h-1.5 w-1.5 rounded-full bg-[#4A7C59]" /> Usually replies within an hour</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F2] p-4">
              {active.messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 ${m.from === "you" ? "bg-[#1A3C2B] text-white" : "border border-[#E5E7EB] bg-white text-[#2C2C2A]"}`}>
                    <p className="text-sm">{m.text}</p>
                    <p className={`mt-0.5 text-[10px] ${m.from === "you" ? "text-white/60" : "text-[#9CA3AF]"}`}>{m.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 border-t border-[#E5E7EB] p-3">
              <Input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={`Message ${active.farmName}…`} />
              <Button onClick={send} size="icon"><Send className="h-4 w-4" /></Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-[#6B7280]">
            <MessageSquare className="h-10 w-10 text-[#1A3C2B]/30" />
            <p className="mt-2">Select a conversation</p>
          </div>
        )}
      </div>
    </div>
  )
}
