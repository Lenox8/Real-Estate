import { useRef } from "react"
import { Menu, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import logo from "@/assets/logo.svg"
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "../ui/sheet"
import { Button } from "../ui/button"

const links = [
  ["home", "Início"], ["projects", "Imóveis"], ["about", "Sobre nós"], ["Testimonials", "Testemunhos"]
]

export function SectionLinks({ mobile = false }: { mobile?: boolean }) {
  return links.map(([id, label]) => {
    const link = <a key={id} className="nav-link" href={`/#${id}`}>{label}</a>
    return mobile ? <SheetClose key={id} asChild>{link}</SheetClose> : link
  })
}

export default function Navbar() {
  const destination = useRef<string | null>(null)
  return (
    <nav aria-label="Principal" className="wrap-site flex min-h-20 items-center justify-between border-b border-white/25 text-white lg:min-h-24">
      <Link to="/" aria-label="Estate, início"><img src={logo} alt="Estate" className="w-28 md:w-32" /></Link>
      <div className="hidden gap-9 text-sm font-medium lg:flex"><SectionLinks /></div>
      <Button asChild className="hidden rounded-full bg-white px-6 text-black hover:bg-primary lg:flex">
        <Link to="/contact">Contacte-nos <ArrowUpRight /></Link>
      </Button>
      <Sheet>
        <SheetTrigger asChild>
          <Button className="size-12 rounded-full bg-white/15 text-white hover:bg-white/30 lg:hidden" aria-label="Abrir menu"><Menu /></Button>
        </SheetTrigger>
        <SheetContent aria-describedby={undefined} className="overflow-y-auto"
          onCloseAutoFocus={event => {
            const id = destination.current
            destination.current = null
            if (!id) return
            const section = document.getElementById(id)
            if (!section) return
            event.preventDefault()
            section.tabIndex = -1
            section.focus({ preventScroll: true })
            section.scrollIntoView()
          }}>
          <SheetTitle>Menu</SheetTitle>
          <nav className="mt-8 grid gap-2" onClick={event => {
            if (event.target instanceof HTMLAnchorElement) {
              destination.current = event.target.hash.slice(1)
            }
          }}>
            <SectionLinks mobile />
            <SheetClose asChild><Link className="nav-link" to="/contact">Contacte-nos</Link></SheetClose>
          </nav>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
