import { Navbar } from "@/components/Navbar";
import { Pricing } from "@/components/Pricing";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background grid-bg selection:bg-accent/30 selection:text-accent-foreground text-foreground relative flex flex-col">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col items-center justify-center pt-24 pb-16">
        <Pricing registration />
      </main>
    </div>
  );
}
