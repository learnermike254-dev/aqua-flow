import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import deliveryImg from "@/assets/aqua-delivery.jpg";

export function Hero() {
  return (
    <section className="aqua-cover relative isolate flex min-h-[470px] items-center overflow-hidden text-primary-foreground">
      <img
        src={deliveryImg}
        alt="AQUA purified water delivery"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-cover-shade" />
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="mb-4 flex items-center gap-2 text-sm font-medium">
          <MapPin className="h-4 w-4" />
          Your neighbourhood. Your water station.
        </p>
        <h1 className="max-w-2xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
          AQUA <span className="block text-3xl font-semibold sm:text-4xl">Water is Life</span>
        </h1>
        <p className="mt-5 max-w-lg text-2xl font-semibold">Pure water, delivered fast.</p>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-primary-foreground/85">
          Find your local station, choose bottles or refills, and order for your home or office. Pay
          directly with M-Pesa or Airtel Money.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="h-12 gap-2 bg-background text-primary hover:bg-background/90"
          >
            <a href="#droppoint">
              Get started now
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
          >
            <Link to="/seller">Join as seller</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
