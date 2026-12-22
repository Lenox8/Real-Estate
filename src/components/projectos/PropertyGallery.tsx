import { useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowLeft, ArrowUpRight, Expand, MapPin, X } from "lucide-react"
import { projectsData } from "@/assets/assets"
import exampleOne from "@/assets/apartment7.jpg"
import exampleTwo from "@/assets/apartment8.jpg"
import Navbar from "../navbar/Navbar"
import { Button } from "../ui/button"

export default function PropertyGallery() {
  const { slug } = useParams()
  const property = projectsData.find(item => item.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    const previous = document.title
    document.title = (property?.title ?? "Imóvel não encontrado") + " | Estate"
    return () => { document.title = previous }
  }, [property])

  return (
    <>
      <header className="bg-neutral-950"><Navbar /></header>
      <main className="wrap-site pb-16 pt-6">
        <a href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm underline-offset-4 hover:underline">
          <ArrowLeft size={18} /> Todos os imóveis
        </a>
        {!property ? <h1 className="mt-8 text-3xl">Imóvel não encontrado</h1> : (
          <div className="motion-safe:animate-in motion-safe:fade-in duration-500">
            <div className="my-7 flex flex-wrap items-end justify-between gap-5">
              <div>
                <h1 className="text-4xl font-medium tracking-tight lg:text-5xl">{property.title}</h1>
                <p className="mt-3 flex items-center gap-2 text-stone-600"><MapPin size={18} />{property.location}</p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <p className="text-xl font-semibold">{property.price}</p>
                <Button asChild className="rounded-full px-6">
                  <Link to="/contact">Fale connosco <ArrowUpRight /></Link>
                </Button>
              </div>
            </div>
            <section aria-label="Galeria de fotografias" className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4">
              {[property.image, exampleOne, exampleTwo].map((src, index) => (
                <Dialog.Root key={src}>
                  <Dialog.Trigger className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100 first:col-span-2 md:aspect-auto md:h-[clamp(180px,22vw,320px)] md:first:row-span-2 md:first:h-auto">
                    <img src={src} alt={`Ampliar fotografia ${index + 1} de ${property.title}`}
                      className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    <Expand aria-hidden className="absolute right-3 bottom-3 size-9 rounded-full bg-black/65 p-2 text-white" />
                  </Dialog.Trigger>
                  <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-40 bg-black/90" />
                    <Dialog.Content aria-describedby={undefined} className="fixed top-1/2 left-1/2 z-50 w-[92vw] -translate-1/2 text-white">
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <Dialog.Title>{property.title} · {index + 1} / 3</Dialog.Title>
                        <Dialog.Close aria-label="Fechar fotografia" className="grid size-12 shrink-0 place-items-center rounded-full hover:bg-white/20"><X /></Dialog.Close>
                      </div>
                      <img className="mx-auto max-h-[75svh] object-contain" src={src} alt={`Fotografia ilustrativa ${index + 1}`} />
                    </Dialog.Content>
                  </Dialog.Portal>
                </Dialog.Root>
              ))}
            </section>
            <p className="mt-4 text-sm text-stone-600">Preço e fotografias ilustrativos. As duas imagens adicionais são exemplos partilhados entre imóveis.</p>
          </div>
        )}
      </main>
    </>
  )
}
