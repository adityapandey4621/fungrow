import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Clock, User } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "How Teen Freelancers are Revolutionizing the Gig Economy",
    excerpt:
      "Discover how teenage freelancers are bringing fresh perspectives and innovative solutions to businesses worldwide.",
    category: "Industry Insights",
    author: "Priya Sharma",
    date: "Jan 15, 2025",
    readTime: "5 min read",
    image: "/teen-working-on-laptop-creative.jpg",
  },
  {
    id: 2,
    title: "5 Essential Skills Every Teenlancer Should Master",
    excerpt:
      "From time management to client communication, learn the key skills that will set you apart as a successful teen freelancer.",
    category: "Skills & Growth",
    author: "Rahul Verma",
    date: "Jan 12, 2025",
    readTime: "7 min read",
    image: "/skills-development-learning.jpg",
  },
  {
    id: 3,
    title: "Success Story: From Student to Six-Figure Freelancer",
    excerpt:
      "Meet Arjun, the 17-year-old who built a thriving video editing business while still attending high school.",
    category: "Success Stories",
    author: "Neha Gupta",
    date: "Jan 10, 2025",
    readTime: "6 min read",
    image: "/successful-young-entrepreneur.jpg",
  },
  {
    id: 4,
    title: "Why Companies are Hiring Teen Freelancers: A Data-Driven Analysis",
    excerpt: "The numbers don't lie. See how businesses are benefiting from working with teenage talent.",
    category: "Industry Insights",
    author: "Dr. Amit Patel",
    date: "Jan 8, 2025",
    readTime: "8 min read",
    image: "/business-data-analytics.jpg",
  },
  {
    id: 5,
    title: "Building Your Portfolio: A Guide for Teenage Freelancers",
    excerpt: "Learn how to create a portfolio that showcases your skills and attracts high-paying clients.",
    category: "Tips & Guides",
    author: "Sarah Johnson",
    date: "Jan 5, 2025",
    readTime: "6 min read",
    image: "/portfolio-design-showcase.jpg",
  },
  {
    id: 6,
    title: "The Future of Work: Gen-Z Leads the Freelance Revolution",
    excerpt: "How Generation Z is reshaping traditional work models and what it means for the future economy.",
    category: "Industry Insights",
    author: "Michael Chen",
    date: "Jan 3, 2025",
    readTime: "9 min read",
    image: "/future-of-work-technology.jpg",
  },
]

const categories = ["All", "Industry Insights", "Success Stories", "Tips & Guides", "Skills & Growth"]

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Funngro Blog
            </h1>
            <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
              Insights, stories, and tips for teen freelancers and businesses hiring young talent
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border bg-card py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className={category === "All" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="group overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {post.category}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
