import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4 lg:px-8">
          <h1 className="mb-8 text-4xl font-bold text-foreground">Terms of Service</h1>
          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-lg">
              <strong className="text-foreground">Last updated:</strong> January 15, 2025
            </p>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Funngro's services, you accept and agree to be bound by the terms and provision
                of this agreement. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">2. Eligibility</h2>
              <p>
                To use our platform as a teen freelancer, you must be between 13-19 years old and have parental consent
                if under 18. Companies hiring must be legitimate registered businesses.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">3. User Accounts</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all
                activities that occur under your account. You must immediately notify us of any unauthorized use.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">4. Payment Terms</h2>
              <p>
                All payments are processed through secure payment gateways. Funngro charges a service fee on completed
                transactions. Payment terms are specified at the time of project agreement.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">5. Content Guidelines</h2>
              <p>
                Users must not post content that is illegal, offensive, or infringes on intellectual property rights. We
                reserve the right to remove content and suspend accounts that violate these guidelines.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">6. Dispute Resolution</h2>
              <p>
                In case of disputes between clients and freelancers, Funngro provides mediation services. We encourage
                all parties to resolve issues amicably through our platform's communication tools.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">7. Limitation of Liability</h2>
              <p>
                Funngro acts as a platform connecting freelancers and clients. We are not responsible for the quality of
                work, payment disputes, or any damages arising from transactions on our platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">8. Contact</h2>
              <p>
                For questions about these Terms of Service, contact us at{" "}
                <a href="mailto:legal@funngro.com" className="text-primary hover:underline">
                  legal@funngro.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
