"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const services = {
    "social-media-marketing": {
        title: "Social Media Marketing",
        description: "Engage your audience with Gen-Z experts who know the trends.",
        features: [
            "Instagram & TikTok Management",
            "Viral Content Creation",
            "Community Engagement",
            "Influencer Marketing",
        ],
    },
    "video-creation": {
        title: "Video Creation",
        description: "High-quality video production and editing for modern platforms.",
        features: [
            "Reels & Shorts Editing",
            "YouTube Video Production",
            "Animation & Motion Graphics",
            "Scriptwriting & Storyboarding",
        ],
    },
    "website-design": {
        title: "Website Design",
        description: "Responsive, modern websites that convert visitors into customers.",
        features: [
            "UI/UX Design",
            "Landing Page Development",
            "CMS Integration",
            "Mobile Optimization",
        ],
    },
    "content-writing": {
        title: "Content Writing",
        description: "Compelling copy that speaks to your target audience.",
        features: [
            "Blog Posts & Articles",
            "Social Media Captions",
            "SEO Content Optimization",
            "Email Newsletters",
        ],
    },
}

export default function ServicePage() {
    const params = useParams()
    const category = params.category as string
    const service = services[category as keyof typeof services]

    if (!service) {
        return (
            <div className="min-h-screen">
                <Header />
                <div className="container mx-auto px-4 py-20 text-center">
                    <h1 className="text-4xl font-bold">Service Not Found</h1>
                    <p className="mt-4 text-muted-foreground">The requested service could not be found.</p>
                    <Link href="/">
                        <Button className="mt-8">Go Home</Button>
                    </Link>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            <Header />

            <section className="bg-primary/5 py-20">
                <div className="container mx-auto px-4 text-center lg:px-8">
                    <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        {service.title}
                    </h1>
                    <p className="mx-auto max-w-2xl text-xl text-muted-foreground">{service.description}</p>
                    <div className="mt-8">
                        <Link href="/hire-talent">
                            <Button size="lg" className="mr-4">
                                Hire Talent
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="mb-8 text-3xl font-bold text-center">What We Offer</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {service.features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 rounded-lg border border-border p-4 bg-card">
                                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                                    <span className="font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
