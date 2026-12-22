import { testimonialsData } from "@/assets/assets"
import RatingStars from "../stars/RatingStars"

export default function Testimonials() {
  return (
    <section id="Testimonials" className="wrap-site section-space">
      <h2>Testemunhos</h2>
      <p className="mt-3 text-stone-600">Exemplos ilustrativos de experiências de clientes.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {testimonialsData.map(item => (
          <article data-aos="fade" key={item.name} className="flex flex-col rounded-2xl border border-stone-200 p-5">
            <div className="flex items-center gap-3">
              <img src={item.image} alt="" loading="lazy" className="size-12 rounded-full object-cover" />
              <div><h3 className="font-semibold">{item.name}</h3><p className="text-sm text-stone-600">{item.title}</p></div>
            </div>
            <blockquote className="my-5 flex-1 leading-7">“{item.text}”</blockquote>
            <RatingStars />
          </article>
        ))}
      </div>
    </section>
  )
}
