import { ArrowDownRight, MapPin } from "lucide-react"
import { Button } from "../ui/button"
import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <div className="wrap-site motion-safe:animate-in motion-safe:fade-in duration-700 flex flex-1 flex-col items-start justify-center py-14">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em]">
        <MapPin size={18} className="text-primary" /> Maputo, Moçambique
      </p>
      <h1 className="mt-6 text-[clamp(2.75rem,6.2vw,6rem)] font-medium leading-[1.06] tracking-[-.055em]">
        Encontre a sua<br />casa em <em className="font-serif font-normal">Maputo</em><span className="text-primary">.</span>
      </h1>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button asChild className="h-13 rounded-full px-5 sm:px-7"><a href="#projects">Ver imóveis <ArrowDownRight /></a></Button>
        <Button asChild className="h-13 rounded-full border border-white/75 bg-black/20 px-5 text-white hover:bg-white hover:text-black sm:px-7">
          <Link to="/contact">Fale connosco</Link>
        </Button>
      </div>
    </div>
  )
}
