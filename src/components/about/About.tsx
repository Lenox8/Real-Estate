import imageAbout from "@/assets/brand_img.png"

const figures = [
  ["5+", "Anos de experiência"], ["12+", "Projectos concluídos"],
  ["1,85 M+", "m² entregues"], ["9+", "Projectos em curso"]
]

export default function About() {
  return (
    <section data-aos="fade" id="about" className="bg-stone-100">
      <div className="wrap-site section-space grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <img src={imageAbout} alt="" loading="lazy" className="mx-auto w-full max-w-md" />
        <div>
          <h2>Sobre a Estate</h2>
          <p className="mt-5 leading-7 text-stone-700">Acompanhamos quem quer comprar, vender ou arrendar casa em Maputo e na Matola, desde a escolha do bairro até à visita ao imóvel.</p>
          <dl className="mt-8 grid grid-cols-2 gap-8 border-t border-stone-300 pt-8">
            {figures.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-2">
                <dt className="text-sm text-stone-700">{label}</dt>
                <dd className="text-3xl font-medium tracking-tight lg:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
