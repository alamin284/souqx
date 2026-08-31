import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import MobileNav from "@/components/MobileNav";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import Marquee from "@/components/Marquee";
import AIChat from "@/components/AIChat";

const products = [
  {
    image:
      "https://images.unsplash.com/photo-1566977776052-6e61e35bf9be?q=80&w=400&auto=format&fit=crop",
    alt: "Perfume",
    name: "Luxury Perfume",
    subtitle: "Essential Scent",
    price: "$89.99",
  },
  {
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=400&auto=format&fit=crop",
    alt: "Fragrance",
    name: "Custom Tailoring Scent",
    subtitle: "Service",
    price: "$89.99",
  },
  {
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=400&auto=format&fit=crop",
    alt: "Minimalist Lamp",
    name: "Ambient Studio Light",
    subtitle: "Home Accent",
    price: "$129.99",
  },
];

const testimonials = [
  {
    image:
      "https://images.unsplash.com/vector-1738925788723-17998085c16b?q=80&w=100&auto=format&fit=crop",
    name: "Mario M.",
    text: "The Trend Alert feature has completely transformed my style! I love getting personalized tips and being the first to know about upcoming products.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop",
    name: "Emily R.",
    text: "I am thrilled with the Eco-Chic Collections. It's amazing to find fashionable pieces that are also environmentally friendly.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    name: "Rina S.",
    text: "The Virtual Try-On feature is a game-changer for online shopping. I love being able to see how outfits look on me before buying.",
  },
  {
    image:
      "https://images.unsplash.com/vector-1749532960847-0321e8e5c2c7?q=80&w=100&auto=format&fit=crop",
    name: "Olivia H.",
    text: "The Exclusive Drops are incredible! I always find one-of-a-kind pieces that help me stand out.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto bg-white shadow-2xl">
      <header className="hero-bg flex min-h-[90vh] flex-col justify-between overflow-hidden bg-cover bg-center p-6 text-white md:p-12">
        <nav className="flex items-center justify-between text-xs font-medium uppercase tracking-wider">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            <span className="normal-case">SouqX</span>
          </Link>

          <div className="hidden items-center space-x-6 text-slate-200 md:flex">
            {["Shop", "About Us", "Products", "Services", "Contact"].map(
              (label, i) => (
                <span key={label} className="flex items-center gap-6">
                  {i > 0 && <span>|</span>}
                  <a
                    href={
                      [
                        "#collection",
                        "#about",
                        "#products",
                        "#services",
                        "#contact",
                      ][i]
                    }
                    className="transition hover:text-yellow-400"
                  >
                    {label}
                  </a>
                </span>
              ),
            )}
          </div>
          <MobileNav />
        </nav>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          <div className="space-y-4 md:col-span-4">
            <p className="max-w-xs text-xs font-light leading-relaxed text-slate-300">
              Sophisticated yet trendy, our collections offer a perfect balance
              of elegance and modern technology, catering to those with a
              discerning eye for quality.
            </p>
            <a
              href="#about"
              className="inline-flex items-center space-x-2 text-xs font-semibold underline underline-offset-4 hover:text-yellow-400"
            >
              <span>Learn More</span>
              <span>→</span>
            </a>
          </div>
          <div className="hidden text-right text-xs font-light tracking-widest text-slate-300 md:col-span-8 md:block">
            <span className="font-semibold text-white">01</span> / 05
          </div>
        </div>

        <div className="mb-6 mt-16 grid grid-cols-1 items-end gap-6 md:grid-cols-12">
          <div className="space-y-6 md:col-span-8">
            <div className="flex flex-wrap gap-2 text-xs">
              {["Boldly You", "Effortless Tech", "Urban Vogue"].map((x) => (
                <span
                  key={x}
                  className="rounded-full bg-white/20 px-4 py-1.5 font-medium backdrop-blur-md"
                >
                  {x}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-light leading-tight tracking-tight sm:text-6xl md:text-7xl">
              Express <span className="font-bold">Your Individuality</span>{" "}
              <br />
              with <span className="font-serif-italic">Distinctive</span> Tech
            </h1>
            <div className="pt-2">
              <a
                href="#collection"
                className="inline-flex items-center space-x-3 rounded-full bg-yellow-500 px-5 py-3 text-xs font-semibold uppercase text-black transition hover:bg-yellow-400"
              >
                <span>BUY NOW !!!</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                  ›
                </span>
              </a>

              <AIChat />
            </div>
          </div>

          <div className="flex justify-end md:col-span-4">
            <div className="flex max-w-xs items-center space-x-4 rounded-2xl bg-white/90 p-3 text-slate-900 shadow-xl backdrop-blur-md">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop"
                alt="Featured Product"
                className="h-20 w-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Best
                </span>
                <h4 className="text-sm font-bold leading-tight">Collection</h4>
              </div>
              <button
                aria-label="Open featured collection"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-bold text-white transition hover:bg-yellow-500 hover:text-black"
              >
                ↗
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-slate-100 bg-slate-50/50 py-10">
        <div className="container mx-auto flex flex-wrap items-center justify-around gap-8 px-6 opacity-60 grayscale transition-all duration-300 hover:grayscale-0">
          {["Niscala.io", "SAMTIV", "✶ IEA.", "◇ UNICA", "|| BOKING"].map(
            (brand) => (
              <span
                key={brand}
                className="text-lg font-bold uppercase tracking-widest"
              >
                {brand}
              </span>
            ),
          )}
        </div>
      </section>

      <section id="about" className="px-6 py-20 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="space-y-6 md:col-span-6">
            <h2 className="text-4xl font-light leading-tight text-slate-900 md:text-5xl">
              Sophisticated <span className="font-serif-italic">Style for</span>{" "}
              <br />
              <span className="font-serif-italic">the</span>{" "}
              <span className="font-bold">Audio-Savvy</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">
              Sophisticated yet trendy, our audio collections offer a perfect
              balance of acoustic elegance and modern tech, catering to those
              with a discerning ear for precision.
            </p>
          </div>
          <div className="md:col-span-6">
            <div className="h-72 overflow-hidden rounded-3xl shadow-lg md:h-80">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop"
                alt="Headphones showcase"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="h-64 overflow-hidden rounded-3xl shadow-lg md:h-72">
              <img
                src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop"
                alt="Wireless Earbuds"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>
          <div className="space-y-4 md:col-span-5 md:pl-8">
            {[
              "Style Redefined",
              "Chic Meets Tech",
              "Sound Forward",
              "Modern Elegance",
            ].map((x) => (
              <div
                key={x}
                className="cursor-pointer text-sm font-medium text-slate-500 transition hover:text-black"
              >
                /{x}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-6 py-16 md:px-12">
        <h2 className="mb-12 text-3xl font-light text-slate-900 md:text-4xl">
          Innovative <span className="font-bold">Designs</span> for <br />
          the Modern <span className="font-serif-italic">World</span>
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            [
              "Personal Audio Consultation",
              "One-on-one consultations with professional audiophiles to curate a setup that reflects your unique sound profile and lifestyle.",
            ],
            [
              "Custom Engineering Service",
              "Bespoke materials and expert custom alterations for audio devices that fit perfectly and enhance your daily style.",
            ],
            [
              "Tech Setup Revamp",
              "Design consultants assess and refresh your everyday carry, mixing and matching premium pieces for stylish contemporary living.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="space-y-3 border-t border-slate-300 pt-6"
            >
              <h3 className="text-base font-bold text-slate-900">{title}</h3>
              <p className="text-xs leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="px-6 py-20 md:px-12">
        <h2 className="mb-12 text-4xl font-light text-slate-900 md:text-5xl">
          Urban <span className="font-serif-italic">Vogue</span>
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex flex-col justify-between space-y-4 rounded-3xl bg-slate-50 p-4 md:col-span-4">
            <div className="h-72 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600&auto=format&fit=crop"
                alt="Luxury Watch"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pt-2">
              <span className="block text-right text-[10px] font-semibold text-slate-400">
                20/25
              </span>
              <h4 className="text-base font-bold">
                Everyday{" "}
                <span className="font-serif-italic font-normal">Luxe</span>
              </h4>
              <p className="text-xs text-slate-500">
                Elevate Your Daily Gear with Elegance
              </p>
            </div>
          </div>
          <div className="h-96 overflow-hidden rounded-3xl shadow-sm md:col-span-4 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop"
              alt="Backpack and accessories"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-slate-100 p-6 md:col-span-4">
            <div>
              <div className="text-right text-xs font-semibold text-slate-400">
                20
                <br />
                25
              </div>
              <h4 className="mt-4 text-lg font-light">
                Future <span className="font-serif-italic">of Living</span>
              </h4>
              <p className="mt-2 text-xs text-slate-500">
                Innovative Designs for the Modern World
              </p>
            </div>
            <div className="mt-6 h-48 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=600&auto=format&fit=crop"
                alt="Desk Lamp"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="banner-bg relative bg-cover bg-center px-6 py-24 text-white md:px-12">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-4xl font-light leading-tight md:text-5xl">
            Express <span className="font-serif-italic">Your</span> <br />
            <span className="font-serif-italic">Individuality</span> with <br />
            <span className="font-bold">Distinctive</span> Lifestyle
          </h2>
        </div>
        <button
          aria-label="Explore lifestyle"
          className="absolute bottom-8 right-8 flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/20 text-xl text-white backdrop-blur-md transition hover:border-yellow-500 hover:bg-yellow-500 hover:text-black md:bottom-12 md:right-12"
        >
          <ArrowUpRight size={22} />
        </button>
      </section>

      <section id="collection" className="px-6 py-20 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-4">
            <div className="flex items-center space-x-3">
              <h2 className="text-4xl font-light">Fall</h2>
              <span className="rounded-full border border-slate-300 px-3 py-1 text-xs">
                2026
              </span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-xs">
                ↗
              </span>
            </div>
            <h3 className="text-3xl font-bold">Collection</h3>
            <div className="text-xs text-slate-400">
              01<span className="text-slate-300">/05</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              Step into the future with our forward-thinking products that push
              the boundaries of traditional design, ideal for the contemporary
              visionary.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <button className="flex items-center space-x-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs text-white transition hover:bg-yellow-500 hover:text-black">
                <span>Explore More</span>
                <ArrowRight size={14} />
              </button>
              <div className="flex space-x-2 text-xs text-slate-400">
                <button aria-label="Previous">‹</button>
                <span>• • •</span>
                <button aria-label="Next">›</button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-8">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <section className="px-6 py-20 md:px-12">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-4xl font-light text-slate-900">
              Our <span className="font-serif-italic">Best</span> <br />
              <span className="font-bold">Features</span>
            </h2>
          </div>
          <div className="md:col-span-6">
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-900">
              Sustainable Design
            </h4>
            <p className="text-xs leading-relaxed text-slate-500">
              Discover a new level of lifestyle excellence with these standout
              features that cater to your style needs and values. Join us in
              redefining what it means to live with purpose and passion.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            [
              "Be the",
              "Trendsetter.",
              "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop",
              "Trendsetter",
            ],
            [
              "Style with a",
              "Conscience",
              "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=400&auto=format&fit=crop",
              "Conscience",
            ],
            [
              "See Before",
              "You Buy",
              "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop",
              "Try before buy",
            ],
            [
              "Exclusive",
              "Collections",
              "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=400&auto=format&fit=crop",
              "Exclusive Collection",
            ],
          ].map(([first, second, image, alt]) => (
            <div
              key={second}
              className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
            >
              <div className="max-w-[50%] space-y-2">
                <h3 className="text-base font-semibold leading-tight">
                  {first} <br />
                  <span className="font-serif-italic font-normal">
                    {second}
                  </span>
                </h3>
              </div>
              <div className="h-28 w-44 overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={alt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative bg-slate-50/50 px-6 py-20 md:px-12">
        <h2 className="mb-12 text-3xl font-light text-slate-900 md:text-4xl">
          What Our <span className="font-bold">Customers</span> <br />
          <span className="font-bold">Are</span>{" "}
          <span className="font-serif-italic">Saying</span>
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </div>
        <button
          aria-label="Next testimonials"
          className="absolute bottom-20 right-12 hidden h-12 w-12 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition hover:bg-slate-900 hover:text-white md:flex"
        >
          →
        </button>
      </section>

      <section
        id="contact"
        className="cta-bg relative overflow-hidden bg-cover bg-center px-6 py-28 text-white md:px-12"
      >
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center space-y-6 text-center">
          <div className="absolute -top-12 right-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-black shadow-lg md:right-10">
            50%
          </div>
          <h2 className="text-5xl font-light tracking-tight sm:text-7xl">
            GET IN <span className="font-serif-italic">TOUCH</span>
          </h2>
          <div className="flex flex-col items-center space-y-4 pt-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <a
              href="#collection"
              className="inline-flex items-center space-x-3 rounded-full bg-yellow-500 px-5 py-3 text-xs font-semibold uppercase text-black transition hover:bg-yellow-400"
            >
              <span>BUY NOW !!!</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white">
                ›
              </span>
            </a>
            <span className="px-4 text-xs text-slate-300">
              Step Into Your Virtual Wardrobe Now!
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              {["Boldly You", "Effortless Glam", "Urban Vogue"].map((x) => (
                <span
                  key={x}
                  className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-md"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 bg-white px-6 py-12 text-xs text-slate-500 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <h3 className="text-xl font-bold text-slate-900">SouqX</h3>
            <p className="max-w-xs leading-relaxed text-slate-500">
              Sophisticated yet trendy, our collections offer a perfect balance
              of elegance and modernity, catering to those with a discerning eye
              for fashion.
            </p>
            <div className="flex space-x-4 text-sm text-slate-400">
              <a
                href="#"
                aria-label="Social 1"
                className="hover:text-slate-900"
              >
                ◻
              </a>
              <a
                href="#"
                aria-label="Social 2"
                className="hover:text-slate-900"
              >
                ○
              </a>
              <a
                href="#"
                aria-label="Social 3"
                className="hover:text-slate-900"
              >
                △
              </a>
              <a
                href="#"
                aria-label="Social 4"
                className="hover:text-slate-900"
              >
                ◇
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 md:col-span-7">
            <div>
              <h4 className="mb-3 font-bold text-slate-900">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:underline">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-slate-900">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="hover:underline">
                    About Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-bold text-slate-900">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:underline">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Partners
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
