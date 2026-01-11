import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DollarSign, Lightbulb, Clock, Video, Pencil, Code, Share2, ArrowRight, Star } from "lucide-react"
import { LogoMarquee } from "@/components/logo-marquee"
import Link from "next/link"
import { AnimatedSection } from "@/components/ui/animated-section"
import { TypewriterEffect } from "@/components/ui/typewriter-effect"

export default function HomePage() {
  return (
    <div className="min-h-screen page-transition">
      <Header />


      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-20 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Star className="h-4 w-4 fill-primary" />
              As seen on Shark Tank India
            </div>
            <div className="mb-6 flex justify-center">
              <TypewriterEffect
                words={[
                  { text: "Unlock", className: "text-foreground" },
                  { text: "Teen", className: "text-primary" },
                  { text: "Talent", className: "text-primary" },
                ]}
                className="mb-6"
                cursorClassName="bg-primary h-10 w-1 rounded-full"
              />
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl sr-only">
              Unlock the Power of Teen Talent for Your Business
            </h1>
            <p className="mb-8 text-pretty text-lg text-muted-foreground sm:text-xl lg:text-2xl leading-relaxed">
              Cost-effective, innovative, and timely project delivery from the next generation of professionals.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/hire-talent">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Hire Teenlancers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/for-teens">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <AnimatedSection className="border-b border-border bg-card py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <Link href="/hire-talent">
              <Card className="h-full border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg cursor-pointer">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">Cost-Effective Solutions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Access talented teenagers at competitive rates without compromising on quality. Save up to 60% on
                  project costs.
                </p>
              </Card>
            </Link>

            <Link href="/hire-talent">
              <Card className="h-full border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg cursor-pointer">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">Innovative Perspectives</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Gen-Z insights and creativity that resonate with modern audiences. Fresh ideas for your business.
                </p>
              </Card>
            </Link>

            <Link href="/hire-talent">
              <Card className="h-full border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg cursor-pointer">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">Timely Project Delivery</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Eager, motivated teens who deliver quality work on time. Build your projects faster than ever.
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* How It Works */}
      <AnimatedSection className="border-b border-border py-20" delay={2}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Get started with Funngro in four simple steps
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "1",
                title: "Post a Project",
                description: "Describe your project requirements and budget in minutes",
              },
              {
                number: "2",
                title: "Review Applicants",
                description: "Browse qualified teen freelancers and review their profiles",
              },
              {
                number: "3",
                title: "Collaborate & Manage",
                description: "Work together using our built-in project management tools",
              },
              {
                number: "4",
                title: "Project Complete",
                description: "Review deliverables and release payment securely",
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {step.number}
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                {index < 3 && (
                  <div
                    className="absolute right-0 top-6 hidden h-0.5 w-full bg-border lg:block"
                    style={{ left: "3.5rem" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Talent Categories */}
      <AnimatedSection className="border-b border-border bg-card py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Talent Categories
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Find the perfect teen freelancer for your project needs
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Share2,
                title: "Social Media Marketing",
                slug: "social-media-marketing",
                description: "Instagram, TikTok, and social media management by digital natives",
              },
              {
                icon: Video,
                title: "Video Creation",
                slug: "video-creation",
                description: "Professional video editing, animation, and content creation",
              },
              {
                icon: Code,
                title: "Website Design",
                slug: "website-design",
                description: "Modern, responsive websites built with the latest technologies",
              },
              {
                icon: Pencil,
                title: "Content Writing",
                slug: "content-writing",
                description: "Engaging blogs, articles, and copy that connects with audiences",
              },
            ].map((category, index) => (
              <Link key={index} href={`/services/${category.slug}`}>
                <Card
                  className="group h-full cursor-pointer border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">{category.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Trust & Testimonials */}
      <AnimatedSection className="border-b border-border py-20" delay={2}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Leading Companies
            </h2>
          </div>

          <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Sarah Johnson",
                company: "TechStart Inc",
                quote:
                  "Funngro connected us with incredibly talented teens who brought fresh perspectives to our social media campaigns. ROI increased by 300%!",
              },
              {
                name: "Michael Chen",
                company: "Creative Studios",
                quote:
                  "The video content created by our teen freelancer was professional, creative, and delivered ahead of schedule. Highly recommend!",
              },
              {
                name: "Priya Sharma",
                company: "Digital Marketing Co",
                quote:
                  "Cost-effective without compromising quality. Our teen freelancers understand Gen-Z audiences better than anyone else.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-border bg-card p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card p-8">
            <h3 className="mb-6 text-center text-lg font-semibold text-foreground">We are Featured in</h3>
            <LogoMarquee />
          </div>
        </div>
      </AnimatedSection>

      <Footer />
    </div>
  )
}
