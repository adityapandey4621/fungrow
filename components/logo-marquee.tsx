"use client"

export function LogoMarquee() {
  const logos = [
    { name: "Times of India", image: "/logos/times-of-india.svg" },
    { name: "The Hindu", image: "/logos/the-hindu.svg" },
    { name: "YourStory", image: "/logos/yourstory.svg" },
    { name: "Inc42", image: "/logos/inc42.svg" },
    { name: "Economic Times", image: "/logos/economic-times.svg" },
    { name: "Business Standard", image: "/logos/business-standard.svg" },
    { name: "Mint", image: "/logos/mint.svg" },
    { name: "Forbes India", image: "/logos/forbes-india.svg" },
    { name: "Entrepreneur India", image: "/logos/entrepreneur.svg" },
    { name: "Indian Express", image: "/logos/indian-express.svg" },
    { name: "CNBC TV18", image: "/logos/cnbc.svg" },
    { name: "Hindustan Times", image: "/logos/hindustan-times.svg" },
  ]

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-card to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-card to-transparent" />

      <div className="flex animate-marquee gap-16 py-8">
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={index}
            className="flex h-12 w-32 flex-shrink-0 items-center justify-center grayscale transition-all hover:grayscale-0"
          >
            <div className="text-center text-base font-bold text-muted-foreground opacity-70 transition-opacity hover:opacity-100">
              {logo.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
