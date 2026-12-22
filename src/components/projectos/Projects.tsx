import { projectsData } from "@/assets/assets"
import { ArrowUpRight, MapPin, ImageOff } from "lucide-react"
import { Link } from "react-router-dom"
import { useState } from "react"

function PropertyPhoto({ src }: { src: string }) {
  const [status, setStatus] = useState("loading")
  return (
    <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-stone-100">
      {status === "error" ? <p className="flex gap-2"><ImageOff /> Imagem indisponível</p> :
        <img src={src} alt="" loading="lazy" onLoad={() => setStatus("ready")} onError={() => setStatus("error")}
          className={`size-full object-cover transition-transform duration-300 group-hover:scale-105 ${status === "loading" ? "animate-pulse bg-stone-200" : ""}`} />}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="wrap-site section-space">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2>Imóveis em destaque</h2>
        <p className="text-sm text-stone-600">Imóveis e preços ilustrativos em meticais</p>
      </div>
      {!projectsData.length && <p role="status">De momento, não há imóveis disponíveis.</p>}
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {projectsData.map(item => (
          <article data-aos="fade" key={item.slug}>
            <Link to={`/imoveis/${item.slug}`} className="group block rounded-2xl">
              <PropertyPhoto src={item.image} />
              <div className="mt-5 flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-stone-300 group-hover:bg-primary group-focus-visible:bg-primary">
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <p className="flex items-center gap-1 text-sm text-stone-600"><MapPin size={16} />{item.location}</p>
              <p className="mt-3 font-semibold">{item.price}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
