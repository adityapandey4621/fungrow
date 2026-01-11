"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Briefcase, Clock, DollarSign } from "lucide-react"

export default function HireTalentPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-background py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Post Your Project & Find Top Teen Talent
            </h1>
            <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
              Connect with skilled teenage freelancers ready to bring fresh perspectives to your projects
            </p>
          </div>
        </div>
      </section>

      {/* Project Post Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Card className="border-border bg-card p-8">
              <h2 className="mb-6 text-2xl font-bold text-foreground">Project Details</h2>

              <form className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="project-title">Project Title</Label>
                  <Input id="project-title" placeholder="e.g., Social Media Content Creator Needed" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social-media">Social Media Marketing</SelectItem>
                      <SelectItem value="video">Video Creation</SelectItem>
                      <SelectItem value="design">Graphic Design</SelectItem>
                      <SelectItem value="web">Web Development</SelectItem>
                      <SelectItem value="content">Content Writing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project requirements, deliverables, and expectations..."
                    rows={6}
                    required
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget (₹)</Label>
                    <Input id="budget" type="number" placeholder="5000" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Project Duration</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-week">Less than 1 week</SelectItem>
                        <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                        <SelectItem value="2-4-weeks">2-4 weeks</SelectItem>
                        <SelectItem value="1-2-months">1-2 months</SelectItem>
                        <SelectItem value="2-months">More than 2 months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Required Skills (comma separated)</Label>
                  <Input id="skills" placeholder="e.g., Instagram, Video Editing, Canva" />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  Post Project
                </Button>
              </form>
            </Card>

            {/* Benefits */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <Card className="border-border bg-background p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Quality Talent</h3>
                <p className="text-sm text-muted-foreground">Vetted teen freelancers with proven skills</p>
              </Card>

              <Card className="border-border bg-background p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Cost Effective</h3>
                <p className="text-sm text-muted-foreground">Save up to 60% on project costs</p>
              </Card>

              <Card className="border-border bg-background p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">Timely project completion guaranteed</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
