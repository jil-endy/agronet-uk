"use client"
import { useState } from "react"
import {
  ScanLine, Upload, Sparkles, AlertTriangle, ShieldCheck, Leaf, TrendingDown, Loader2, RotateCcw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "sonner"

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`

interface Diagnosis {
  disease: string
  crop: string
  severity: "Mild" | "Moderate" | "Severe"
  confidence: number
  yieldImpact: number
  summary: string
  treatment: string[]
  prevention: string[]
}

const SAMPLES: { id: string; label: string; image: string; result: Diagnosis }[] = [
  {
    id: "tomato",
    label: "Tomato leaf",
    image: img("photo-1592841200221-a6898f307baa"),
    result: {
      disease: "Early Blight (Alternaria solani)",
      crop: "Tomato",
      severity: "Moderate",
      confidence: 92,
      yieldImpact: 18,
      summary: "Concentric dark lesions with yellow halos detected on lower foliage — consistent with early blight, a common fungal disease in humid UK summers.",
      treatment: [
        "Remove and destroy affected lower leaves immediately to slow spread.",
        "Apply a copper-based or chlorothalonil fungicide at 7–10 day intervals.",
        "Improve airflow by staking and pruning; avoid overhead watering.",
      ],
      prevention: [
        "Rotate crops on a 3-year cycle away from solanaceous plants.",
        "Mulch to prevent soil splash onto leaves.",
        "Choose resistant cultivars (e.g. 'Mountain Magic') next season.",
      ],
    },
  },
  {
    id: "potato",
    label: "Potato foliage",
    image: img("photo-1518977676601-b53f82aba655"),
    result: {
      disease: "Late Blight (Phytophthora infestans)",
      crop: "Potato",
      severity: "Severe",
      confidence: 96,
      yieldImpact: 41,
      summary: "Rapidly spreading water-soaked lesions with white sporulation on leaf undersides — a high-risk late blight signature. Act within 24–48 hours.",
      treatment: [
        "Apply a systemic fungicide (e.g. mandipropamid) without delay.",
        "Haulm destruction may be necessary on badly affected rows to protect tubers.",
        "Harvest healthy tubers only in dry conditions and cure before storage.",
      ],
      prevention: [
        "Monitor Hutton Criteria blight alerts during the growing season.",
        "Plant certified seed potatoes and earth up generously.",
        "Destroy volunteer plants and cull piles that harbour the pathogen.",
      ],
    },
  },
  {
    id: "lettuce",
    label: "Lettuce / leafy green",
    image: img("photo-1622206151226-18ca2c9ab4a1"),
    result: {
      disease: "Downy Mildew (Bremia lactucae)",
      crop: "Lettuce",
      severity: "Mild",
      confidence: 88,
      yieldImpact: 9,
      summary: "Pale angular patches bounded by leaf veins with light fuzz underneath — early-stage downy mildew. Caught early, this is very manageable.",
      treatment: [
        "Remove outer affected leaves at harvest and increase spacing.",
        "Reduce leaf wetness — water at the base, early in the day.",
        "Apply an approved biofungicide if conditions stay damp.",
      ],
      prevention: [
        "Grow mildew-resistant varieties under cover where possible.",
        "Avoid dense sowing and improve ventilation in polytunnels.",
        "Clear crop debris promptly after harvest.",
      ],
    },
  },
]

const sevStyle: Record<string, string> = {
  Mild: "bg-[#4A7C59] text-white",
  Moderate: "bg-[#C8832A] text-white",
  Severe: "bg-[#C0392B] text-white",
}

export default function CropDiagnosisPage() {
  const [selected, setSelected] = useState(SAMPLES[0].id)
  const [status, setStatus] = useState<"idle" | "analysing" | "done">("idle")
  const [result, setResult] = useState<Diagnosis | null>(null)

  const sample = SAMPLES.find((s) => s.id === selected)!

  const analyse = () => {
    setStatus("analysing")
    setResult(null)
    setTimeout(() => {
      setResult(sample.result)
      setStatus("done")
      toast.success("Analysis complete")
    }, 1900)
  }

  const reset = () => {
    setStatus("idle")
    setResult(null)
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-2 flex items-center gap-2">
        <Badge className="bg-[#1A3C2B] text-white"><Sparkles className="mr-1 h-3 w-3" />AI Powered</Badge>
        <Badge className="bg-[#C8832A] text-white">Beta</Badge>
      </div>
      <h1 className="font-playfair text-3xl font-bold text-[#2C2C2A]">Crop Diagnosis</h1>
      <p className="mb-8 mt-1 text-[#6B7280]">Upload a photo of an affected crop and our AI agronomist will identify the issue, severity and a treatment plan in seconds.</p>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">1. Choose a sample image</h2>
          <p className="text-sm text-[#6B7280]">Pick a sample, or use the upload button to simulate your own.</p>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {SAMPLES.map((s) => (
              <button key={s.id} onClick={() => { setSelected(s.id); reset() }}
                className={`overflow-hidden rounded-xl border-2 transition-all ${selected === s.id ? "border-[#1A3C2B] ring-2 ring-[#1A3C2B]/15" : "border-transparent hover:border-[#1A3C2B]/30"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.label} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E7EB]">
            <div className="relative aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sample.image} alt={sample.label} className="h-full w-full object-cover" />
              {status === "analysing" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A3C2B]/70 text-white">
                  <div className="relative">
                    <ScanLine className="h-10 w-10 animate-pulse" />
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium"><Loader2 className="h-4 w-4 animate-spin" /> Analysing leaf tissue…</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => toast.message("Camera upload (demo) — using selected sample")}>
              <Upload className="h-4 w-4" /> Upload photo
            </Button>
            {status === "done" ? (
              <Button className="flex-1" variant="outline" onClick={reset}><RotateCcw className="h-4 w-4" /> New scan</Button>
            ) : (
              <Button className="flex-1" onClick={analyse} disabled={status === "analysing"}>
                {status === "analysing" ? <><Loader2 className="h-4 w-4 animate-spin" /> Analysing…</> : <><ScanLine className="h-4 w-4" /> Analyse crop</>}
              </Button>
            )}
          </div>
        </div>

        {/* Result */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-playfair text-lg font-semibold text-[#2C2C2A]">2. Diagnosis</h2>

          {!result && status !== "analysing" && (
            <div className="flex h-[85%] flex-col items-center justify-center py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1A3C2B]/8"><ScanLine className="h-7 w-7 text-[#1A3C2B]" /></span>
              <p className="mt-4 max-w-xs text-sm text-[#6B7280]">Your AI diagnosis will appear here once you analyse a crop image.</p>
            </div>
          )}

          {status === "analysing" && (
            <div className="space-y-3 py-10">
              {[0, 1, 2, 3].map((i) => <div key={i} className="h-4 animate-pulse rounded bg-[#1A3C2B]/8" style={{ width: `${90 - i * 12}%` }} />)}
            </div>
          )}

          {result && status === "done" && (
            <div className="mt-4 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={sevStyle[result.severity]}><AlertTriangle className="mr-1 h-3 w-3" />{result.severity}</Badge>
                  <Badge className="bg-[#1A3C2B]/8 text-[#1A3C2B]"><Leaf className="mr-1 h-3 w-3" />{result.crop}</Badge>
                </div>
                <h3 className="mt-2 font-playfair text-xl font-bold text-[#2C2C2A]">{result.disease}</h3>
                <p className="mt-1 text-sm text-[#6B7280]">{result.summary}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#1A3C2B]/5 p-3">
                  <p className="text-xs text-[#6B7280]">AI confidence</p>
                  <p className="font-playfair text-2xl font-bold text-[#1A3C2B]">{result.confidence}%</p>
                  <Progress value={result.confidence} className="mt-1 h-1.5" indicatorClassName="bg-[#1A3C2B]" />
                </div>
                <div className="rounded-xl bg-[#C0392B]/5 p-3">
                  <p className="flex items-center gap-1 text-xs text-[#6B7280]"><TrendingDown className="h-3 w-3" />Est. yield impact</p>
                  <p className="font-playfair text-2xl font-bold text-[#C0392B]">{result.yieldImpact}%</p>
                  <Progress value={result.yieldImpact} className="mt-1 h-1.5" indicatorClassName="bg-[#C0392B]" />
                </div>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#2C2C2A]"><ShieldCheck className="h-4 w-4 text-[#C8832A]" /> Treatment plan</p>
                <ul className="space-y-1.5">
                  {result.treatment.map((t, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#2C2C2A]/85">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C8832A] text-[10px] font-bold text-white">{i + 1}</span>{t}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[#2C2C2A]"><Leaf className="h-4 w-4 text-[#4A7C59]" /> Prevention</p>
                <ul className="space-y-1.5">
                  {result.prevention.map((t, i) => (
                    <li key={i} className="flex gap-2 text-sm text-[#2C2C2A]/85"><span className="text-[#4A7C59]">•</span>{t}</li>
                  ))}
                </ul>
              </div>

              <Button variant="outline" className="w-full" onClick={() => toast.success("Diagnosis saved to crop records")}>Save to crop records</Button>
            </div>
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#9CA3AF]">AI diagnoses are advisory. For severe or notifiable diseases, consult a qualified agronomist or the APHA.</p>
    </div>
  )
}
