import Navbar from "../navbar/Navbar"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"

export default function Contact() {
  useEffect(() => window.scrollTo({ top: 0, behavior: "instant" }), [])
  const [error, setError] = useState(false)
  return (
    <div className="min-h-svh bg-neutral-900 bg-[linear-gradient(#0009,#0009),url('/contactuUsBg.jpg')] bg-cover bg-center">
      <Navbar />
      <main className="wrap-site py-12">
        <form className="mx-auto grid max-w-lg gap-5 rounded-2xl bg-white p-6 sm:p-10"
          onSubmit={event => { event.preventDefault(); setError(true) }}>
          <h1 className="text-3xl font-semibold tracking-tight">Fale connosco</h1>
          <p className="text-sm text-stone-600">Formulário de demonstração. O envio está indisponível.</p>
          <label>Nome<Input className="field" autoComplete="name" required pattern=".*\S.*" title="Indique o seu nome" /></label>
          <label>Endereço de email<Input type="email" className="field" autoComplete="email" required /></label>
          <label>Mensagem (opcional)
            <textarea className="field min-h-32 w-full rounded-md border p-3" placeholder="Que imóvel ou bairro lhe interessa?" />
          </label>
          <Button className="h-12 rounded-full">Enviar mensagem</Button>
          {error && <p role="alert" className="text-red-800">A mensagem não foi enviada. Copie o texto antes de sair.</p>}
        </form>
      </main>
    </div>
  )
}
