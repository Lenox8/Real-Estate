import logo from "@/assets/logo.svg"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { SectionLinks } from "../navbar/Navbar"

export default function Footer() {
  return (
    <footer className="bg-neutral-950 py-12 text-white">
      <div className="wrap-site grid gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-20">
        <div>
          <a href="#home"><img src={logo} alt="Estate, início" /></a>
          <p className="mt-5 text-stone-300">Compra, venda e arrendamento de imóveis em Moçambique.</p>
        </div>
        <nav aria-label="Rodapé" className="grid grid-cols-2 text-sm lg:grid-cols-1"><SectionLinks /></nav>
        <div>
          <label htmlFor="newsletter" className="font-medium">Novidades por email</label>
          <div className="my-3 flex gap-2">
            <Input id="newsletter" type="email" disabled placeholder="O seu email" className="h-12 min-w-0 placeholder:text-white disabled:opacity-80" />
            <Button disabled className="h-12 disabled:opacity-80">Subscrever</Button>
          </div>
          <p className="text-sm text-stone-300">Subscrições indisponíveis de momento.</p>
        </div>
      </div>
      <p className="wrap-site mt-10 border-t border-white/20 pt-6 text-sm text-stone-300">© {new Date().getFullYear()} Estate. Todos os direitos reservados.</p>
    </footer>
  )
}
