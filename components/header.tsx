"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 text-primary-foreground"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2L12 10M12 10C9 10 7 12 7 15L7 22M12 10C15 10 17 12 17 15L17 22" />
              <circle cx="12" cy="10" r="2" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-bold text-foreground">Funngro</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/for-teens" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            For Teens
          </Link>
          <Link
            href="/hire-talent"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Company
          </Link>
          <Link href="/blog" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Blog
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login">
            <Button variant="outline" size="sm">
              Login
            </Button>
          </Link>
          <Link href="/hire-talent">
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Hire Talent
            </Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col gap-4 p-4">
            <Link href="/" className="text-sm font-medium text-foreground">
              Home
            </Link>
            <Link href="/for-teens" className="text-sm font-medium text-foreground">
              For Teens
            </Link>
            <Link href="/hire-talent" className="text-sm font-medium text-foreground">
              Company
            </Link>
            <Link href="/blog" className="text-sm font-medium text-foreground">
              Blog
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/login">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Login
                </Button>
              </Link>
              <Link href="/hire-talent">
                <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Hire Talent
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
