import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32">
        <div className="container flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
            AI-powered life admin
          </div>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your money works harder
            <span className="text-primary"> while you sleep</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            Bento plugs into your financial accounts and automatically saves you
            money — canceling forgotten subscriptions, negotiating bills lower,
            filing refunds, and tracking warranties. The average customer saves
            $500–$2,000/year with zero ongoing effort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/calculator"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-4 text-base font-medium text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
            >
              Find Your Money Leaks — Free
            </Link>
            <Link
              href="/lifetime"
              className="inline-flex items-center justify-center rounded-md border px-8 py-4 text-base font-medium hover:bg-muted transition-colors"
            >
              $29 Lifetime Deal
            </Link>
          </div>
          <p className="text-sm text-muted-foreground pt-2">
            Free scan &middot; No account required &middot; Takes 2 minutes
          </p>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 pt-4 text-sm text-muted-foreground">
            <span>🔒 Bank-level encryption</span>
            <span className="hidden sm:inline">·</span>
            <span>⏱️ 2-minute scan</span>
            <span className="hidden sm:inline">·</span>
            <span>🛡️ Double money-back guarantee</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to start saving money automatically.
            </p>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl mb-4">
            Find out how much you&apos;re losing
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Take the free Money Leak Quiz. See exactly where your money is going — in 2 minutes.
            No account needed.
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 text-base font-medium text-primary shadow-lg hover:bg-white/90 transition-colors"
          >
            Scan Your Money Leaks — Free
          </Link>
        </div>
      </section>
    </div>
  );
}
