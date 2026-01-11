import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { DollarSign, Award, Briefcase, ArrowRight, Smartphone } from "lucide-react"

export default function ForTeensPage() {
  return (
    <div className="min-h-screen page-transition">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container relative mx-auto px-4 py-20 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Earn, Learn, and Grow as a Teenlancer
            </h1>
            <p className="mb-8 text-pretty text-lg text-muted-foreground sm:text-xl lg:text-2xl leading-relaxed">
              Work on real projects, build your portfolio, and gain financial independence.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="/login">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Earning Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="https://apps.apple.com/app/funngro" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline">
                  Download App
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Teens */}
      <section className="border-b border-border bg-card py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Join Funngro?
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-border bg-background p-8 transition-all hover:border-primary/50">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-foreground">Earn Real Money</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get paid for your skills and creativity. Set your own rates and work on projects you're passionate
                about.
              </p>
            </Card>

            <Card className="border-border bg-background p-8 transition-all hover:border-primary/50">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-foreground">Gain Valuable Experience</h3>
              <p className="text-muted-foreground leading-relaxed">
                Work with real companies on real projects. Build skills that colleges and future employers value.
              </p>
            </Card>

            <Card className="border-border bg-background p-8 transition-all hover:border-primary/50">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-foreground">Build Your Portfolio</h3>
              <p className="text-muted-foreground leading-relaxed">
                Showcase your work to the world. Create a professional portfolio that opens doors to future
                opportunities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Start */}
      <section className="border-b border-border py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Get Started in 3 Easy Steps
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Join thousands of teens already earning on Funngro
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                number: "1",
                title: "Create Your Profile",
                description: "Sign up and showcase your skills, experience, and passion projects in minutes",
              },
              {
                number: "2",
                title: "Apply for Projects",
                description: "Browse exciting opportunities and submit proposals for projects that interest you",
              },
              {
                number: "3",
                title: "Get Paid Securely",
                description: "Complete projects, receive reviews, and get paid directly to your account",
              },
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
                  {step.number}
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="border-b border-border bg-card py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Success Stories
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Real stories from real teenlancers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "From Zero to ₹50,000 in 3 Months",
                excerpt:
                  "Meet Arjun, a 16-year-old video editor who turned his passion into profit. Learn how he built a thriving freelance career while still in high school.",
                image: "/teenager-working-on-laptop-video-editing.jpg",
              },
              {
                title: "How I Built My Design Portfolio",
                excerpt:
                  "Priya, 17, shares her journey from beginner to professional designer. Discover the projects that helped her get noticed by top companies.",
                image: "/teenage-girl-designing-on-laptop.jpg",
              },
              {
                title: "Balancing School and Freelancing",
                excerpt:
                  "Rahul, 15, reveals his time management secrets. Learn how he maintains top grades while earning money as a content writer.",
                image: "/teenage-boy-studying-and-working.jpg",
              },
            ].map((story, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-border bg-background transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={story.image || "/placeholder.svg"}
                    alt={story.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold text-foreground">{story.title}</h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">{story.excerpt}</p>
                  <Button variant="link" className="p-0 text-primary">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* App Download */}
      <section className="border-b border-border py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                <Smartphone className="h-4 w-4" />
                Download Our App
              </div>
              <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Take Your Freelance Career Anywhere
              </h2>
              <p className="mb-8 text-pretty text-lg text-muted-foreground leading-relaxed">
                Stay connected with clients, manage projects, and get paid on the go with the Funngro mobile app.
                Available on iOS and Android.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="https://apps.apple.com/app/funngro" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                    </svg>
                    App Store
                  </Button>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.funngro"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="outline">
                    <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    Google Play
                  </Button>
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
                <img
                  src="/smartphone-mockup-showing-freelance-app-interface.jpg"
                  alt="Funngro App"
                  className="relative h-auto w-full max-w-sm rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-card py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
              Got questions? We've got answers
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left text-foreground">How do I get paid?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Payments are processed securely through our platform. Once you complete a project and the client
                  approves your work, funds are released to your Funngro wallet. You can then transfer money to your
                  bank account or UPI.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left text-foreground">Is it safe?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We verify all clients and use secure payment escrow systems. Your personal information is protected,
                  and we have a dedicated support team to help resolve any issues. Parents can also monitor their teen's
                  account.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-left text-foreground">What kind of work can I do?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  We offer opportunities in social media marketing, video creation, graphic design, content writing, web
                  development, and more. If you have a skill that businesses need, you can find work on Funngro!
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-left text-foreground">Do I need experience?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  No prior professional experience is required! Many clients are looking for fresh perspectives and are
                  willing to work with beginners. Start with smaller projects to build your portfolio and ratings, then
                  move on to bigger opportunities.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left text-foreground">How much can I earn?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Earnings vary based on your skills, experience, and the projects you take on. Some teenlancers earn
                  ₹5,000-10,000 per month starting out, while experienced freelancers can earn ₹50,000+ per month. You
                  set your own rates!
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
