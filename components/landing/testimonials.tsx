import { Quote } from "lucide-react"
import { TESTIMONIALS } from "@/lib/mock-data"

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Voices from the Field
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Real stories from real people whose lives were changed by your generosity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="bg-card border border-border rounded-2xl p-8 relative hover:shadow-lg transition-shadow duration-200"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <blockquote className="text-foreground text-base leading-relaxed mb-6 font-medium text-pretty">
                "{t.quote}"
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <div className="font-semibold text-foreground text-sm">{t.name}</div>
                  <div className="text-muted-foreground text-xs">{t.location}</div>
                </div>
              </figcaption>

              {/* Decorative line */}
              <div className="absolute top-0 left-8 w-8 h-1 bg-primary rounded-b-full" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
