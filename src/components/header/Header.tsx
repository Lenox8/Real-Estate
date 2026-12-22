import { useEffect, useState } from "react"
import { Pause, Play } from "lucide-react"
import Navbar from "../navbar/Navbar"
import Hero from "../hero/Hero"
import exterior from "@/assets/apartment7.jpg"
import interior from "@/assets/apartment8.jpg"

const photos = ["/header_img.png", exterior, interior]

export default function Header() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const Control = paused ? Play : Pause

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setSlide(current => (current + 1) % photos.length)
    }, 2000)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <header id="home" className="relative isolate flex min-h-[clamp(600px,78svh,840px)] flex-col bg-neutral-900 text-white">
      {photos.map((photo, index) => (
        <img key={photo} src={photo} alt="" fetchPriority={index === 0 ? "high" : "auto"}
          className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ${slide === index ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="photo-shade absolute inset-0 -z-10" />
      <Navbar />
      <Hero />
      <div className="wrap-site flex items-center justify-end gap-3 pb-9">
        <span className="mr-3 flex items-center gap-3 text-sm tabular-nums">
          <span className="sr-only">Fotografia</span>0{slide + 1}
          <span className="h-px w-16 bg-white/70" /><span className="sr-only">de</span>03
        </span>
        <button aria-label={paused ? "Reproduzir carrossel" : "Pausar carrossel"}
          className="grid size-12 place-items-center rounded-full border border-white/70 hover:bg-white hover:text-black"
          onClick={() => setPaused(value => !value)}>
          <Control size={19} />
        </button>
      </div>
    </header>
  )
}
