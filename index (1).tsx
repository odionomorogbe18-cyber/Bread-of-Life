import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import abujaCity from "@/assets/abuja-city.jpg.asset.json";
import zumaRock from "@/assets/zuma-rock.jpg.asset.json";
import abujaInterchange from "@/assets/abuja-interchange.png.asset.json";
import abujaCityGate from "@/assets/abuja-city-gate.jpg.asset.json";
import bolLogo from "@/assets/bol-logo.png.asset.json";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bread of Life — Abuja Artisan Bakery" },
      { name: "description", content: "Sourdough, coconut, fruit, butter and fancy bread — baked fresh daily in Gwarinpa, Abuja. More than just bread, it's good health in every bite." },
      { property: "og:title", content: "Bread of Life — Abuja Artisan Bakery" },
      { property: "og:description", content: "Hand-kneaded artisan loaves delivered fresh across Abuja." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const motionItems = document.querySelectorAll<HTMLElement>("[data-scroll-motion]");
    if (!("IntersectionObserver" in window) || motionItems.length === 0) return;

    document.documentElement.classList.add("scroll-motion-ready");
    let previousScrollY = window.scrollY;
    let direction: "up" | "down" = "down";

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY !== previousScrollY) {
        direction = currentScrollY > previousScrollY ? "down" : "up";
        previousScrollY = currentScrollY;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            element.dataset.motionDirection = direction;
            element.classList.add("is-visible");
          } else {
            element.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.14 },
    );

    motionItems.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      document.documentElement.classList.remove("scroll-motion-ready");
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary text-foreground text-center py-2 px-4 text-sm font-bold tracking-wide">
        🍞 Welcome to Bread of Life Bakery!
      </div>
      <SiteNav />

      {/* Hero — Abuja cityscape */}
      <section className="relative h-[88vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={abujaCity.url}
            alt="Aerial view of Abuja's central business district at sunrise"
            className="w-full h-full object-cover brightness-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-transparent to-foreground/70" />
        </div>
        <div className="relative z-10 text-center px-6 animate-fade-up max-w-4xl">
          <img src={bolLogo.url} alt="Bread of Life logo" className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-6 rounded-full object-cover shadow-2xl ring-4 ring-primary/60" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary font-bold block mb-4">Gwarinpa · Abuja · Nigeria</span>
          <h1 className="font-display text-5xl md:text-8xl text-white italic mb-6 text-balance drop-shadow-2xl">
            Born in Abuja,<br />Baked for the Soul.
          </h1>
          <p className="text-white/90 max-w-[52ch] mx-auto text-lg mb-8 text-pretty font-medium">
            More than just bread — it's good health in every bite. Sourdough, coconut, fruit, butter and fancy loaves, hand-kneaded every morning in Marcus Poli Estate.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/menu"
              className="inline-block bg-primary text-foreground px-8 py-4 text-lg font-bold uppercase tracking-widest shadow-2xl hover:scale-105 transition-transform"
            >
              Taste the Warmth
            </Link>
            <Link
              to="/order"
              className="inline-block border-2 border-white text-white px-8 py-4 text-lg font-bold uppercase tracking-widest hover:bg-white hover:text-foreground transition-colors"
            >
              Place an Order
            </Link>
          </div>
        </div>
      </section>

      {/* Signature loaves callout */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div data-scroll-motion className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Our Daily Batch</span>
            <h2 className="font-display text-4xl md:text-5xl italic">The Signature Loaves</h2>
          </div>
          <p className="max-w-[34ch] text-muted text-sm">
            Soured dough · Coconut · Fruit · Butter · Fancy bread — each a 24-hour labor of love.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link to="/menu" className="bg-foreground text-background px-6 py-3 text-sm font-bold uppercase tracking-widest">
            See full menu
          </Link>
          <Link to="/order" className="border border-foreground px-6 py-3 text-sm font-bold uppercase tracking-widest">
            Go to checkout
          </Link>
        </div>
      </section>

      {/* How it works — Zuma rock side */}
      <section className="bg-foreground text-background py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <h2 data-scroll-motion className="font-display text-5xl italic text-primary">Freshness by Design</h2>
            {[
              ["01", "Order by Midnight", "Secure your loaves for the next day's bake. Our batches are small to keep every crust honest."],
              ["02", "4AM Fire", "We stoke the ovens before the capital wakes. Every loaf is baked fresh for your morning."],
              ["03", "The Abuja Run", "Our riders cross Gwarinpa, Maitama, Wuse and beyond — warm bread at your door before 8:00 AM."],
            ].map(([n, t, d]) => (
              <div key={n} data-scroll-motion className="flex gap-6">
                <span className="font-mono text-4xl text-primary opacity-50">{n}</span>
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">{t}</h4>
                  <p className="text-background/60">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div data-scroll-motion className="relative">
            <img src={zumaRock.url} alt="Zuma Rock standing tall on the road into Abuja" className="w-full aspect-[3/4] object-cover" loading="lazy" />
            <div className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-white/80 bg-foreground/60 px-2 py-1">Zuma Rock · Gateway to Abuja</div>
          </div>
        </div>
      </section>

      {/* Postcards from Abuja — ascending / descending zigzag */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div data-scroll-motion className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold mb-2 block">Postcards from the Capital</span>
          <h2 className="font-display text-4xl md:text-5xl italic max-w-2xl">The city that wakes to the smell of our ovens.</h2>
        </div>
        <div className="space-y-6">
          {[
            { src: abujaCityGate.url, alt: "Abuja City Gate welcoming visitors", label: "You Are Welcome · City Gate", h: "h-56 md:h-72", offset: "md:ml-0 md:mr-auto md:w-[55%]" },
            { src: abujaInterchange.url, alt: "Aerial view of an Abuja interchange weaving through Gwarinpa", label: "Gwarinpa Interchange · Aerial", h: "h-72 md:h-96", offset: "md:ml-auto md:mr-0 md:w-[75%]" },
            { src: abujaCity.url, alt: "Abuja central business district at sunrise", label: "Central District · Sunrise", h: "h-96 md:h-[32rem]", offset: "md:mx-auto md:w-[92%]" },
          ].map((img, i) => (
            <figure key={i} data-scroll-motion className={`relative ${img.offset}`}>
              <img src={img.src} alt={img.alt} loading="lazy" className={`w-full ${img.h} object-cover`} />
              <figcaption className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white bg-foreground/70 px-2 py-1">
                {img.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Support strip */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div data-scroll-motion>
            <span className="font-mono text-xs uppercase tracking-widest text-primary font-bold mb-2 block">We're here for you</span>
            <h2 className="font-display text-4xl md:text-5xl italic mb-6">Questions, tweaks, or a missed delivery?</h2>
            <p className="text-muted">Open a support ticket and our team will respond with a unique reference — track everything in one place.</p>
          </div>
          <div data-scroll-motion className="space-y-3">
            <Link to="/support" className="block bg-foreground text-background px-6 py-4 text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-foreground transition-colors">
              Open a support ticket →
            </Link>
            <Link to="/track" className="block border border-foreground px-6 py-4 text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
              Track your order →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
