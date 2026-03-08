import { Droplets, BookOpen, Heart } from "lucide-react"

const PILLARS = [
  {
    icon: Droplets,
    title: "Water Wells",
    subtitle: "Clean Water for All",
    description:
      "We drill deep wells in remote Moroccan villages where families once walked hours for unsafe water. Each well transforms a community forever.",
    stat: "57 Wells Operational",
    image: "https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?w=600&q=80",
    color: "bg-secondary",
  },
  {
    icon: Heart,
    title: "Medical Aid",
    subtitle: "Free Healthcare Convoys",
    description:
      "Our mobile medical convoys bring doctors, surgeons, and medicine to isolated communities — offering free consultations, eye surgeries, and dental care.",
    stat: "3,400+ Patients Treated",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    color: "bg-destructive/80",
  },
  {
    icon: BookOpen,
    title: "Quran School",
    subtitle: "Light of Knowledge",
    description:
      "Our Quran memorisation schools give children a spiritual foundation, quality education, and a community of learning that will carry them through life.",
    stat: "214 Active Students",
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=600&q=80",
    color: "bg-primary",
  },
]

export function Pillars() {
  return (
    <section id="pillars" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Three Pillars of Impact</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Where Your Donation Goes
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base leading-relaxed text-pretty">
            Every dirham, dollar, and dinar you give fuels one of three life-changing programmes
            in underserved Moroccan communities.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="group rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-foreground/30" />
                  <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl ${pillar.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    {pillar.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-3">{pillar.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{pillar.description}</p>

                  <div className="flex items-center gap-2 pt-3 border-t border-border">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-semibold text-primary">{pillar.stat}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
