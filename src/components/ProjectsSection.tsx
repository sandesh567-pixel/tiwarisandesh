import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Nice Aquarium House — E-Commerce Management System",
    desc: "Developed a full-stack aquarium e-commerce system with product browsing, search, cart, wishlist, checkout, order tracking, reviews, authentication, email notifications, and an admin management panel.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/sandesh567-pixel/nice-aquarium-house-client",
    backend:
      "https://github.com/sandesh567-pixel/nice-aquarium-house-server",
    color: "from-primary/20 to-primary/5",
    fullStack: true,
    slides: [
      { src: "/nice-aquarium/home.jpg", caption: "Home page" },
      { src: "/nice-aquarium/product.jpg", caption: "Product browsing and search" },
      { src: "/nice-aquarium/product-details.jpg", caption: "Product details and reviews" },
      { src: "/nice-aquarium/cart-checkout.jpg", caption: "Cart and checkout" },
      { src: "/nice-aquarium/order-tracking.jpg", caption: "Order tracking" },
      { src: "/nice-aquarium/admin-panel.jpg", caption: "Admin management panel" },
    ],
  },
  {
    title: "Sports Zone — Sports E-Commerce Website",
    desc: "Responsive sports e-commerce front end with a video hero, animated text banner, new arrivals, boots and balls sections, a shop page with product listing, and a login page. Based on a student project and extended with my own upgrades.",
    tech: ["React", "Vite", "Tailwind CSS", "React Router"],
    github: "https://github.com/sandesh567-pixel/sports-zone",
    color: "from-accent to-accent/50",
    slides: [
      { src: "/sports-zone/home.jpg", caption: "Home page" },
      { src: "/sports-zone/new-arrivals.jpg", caption: "New arrivals" },
      { src: "/sports-zone/boots-balls.jpg", caption: "Boots and balls collections" },
      { src: "/sports-zone/shop.jpg", caption: "Shop page" },
      { src: "/sports-zone/login.jpg", caption: "Login page" },
    ],
  },
  {
    title: "Network Design — Cisco Packet Tracer",
    desc: "Created multiple network topologies including routers, switches, and subnetting.",
    tech: ["Cisco", "Networking", "Subnetting"],
    github: "https://github.com/sandesh567-pixel/cisco-networking-labs",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "RC Plane Engineering Project",
    desc: "Designed and built a thermocol-based RC plane with motor and control system.",
    tech: ["Engineering", "Electronics"],
    github:
      "https://github.com/sandesh567-pixel/rc-plane-engineering-project",
    color: "from-accent to-accent/50",
  },
  {
    title: "Banking System (C++)",
    desc: "Developed a basic banking management system using C++ concepts.",
    tech: ["C++", "OOP"],
    github: "https://github.com/sandesh567-pixel/banking-system-cpp",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Personal Portfolio Website",
    desc: "Designed a responsive personal portfolio website showcasing projects and skills.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/sandesh567-pixel/tiwarisandesh",
    color: "from-accent to-accent/50",
  },
];

type Slide = { src: string; caption: string };

const ProjectSlideshow = ({ slides, title }: { slides: Slide[]; title: string }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = slides.length;

  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 4500);
    return () => clearInterval(id);
  }, [paused, total]);

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (diff > 50) prev();
      else if (diff < -50) next();
    }
    setTouchStartX(null);
    setPaused(false);
  };

  return (
    <div
      className="relative mb-5 overflow-hidden rounded-xl border border-border bg-muted"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        setTouchStartX(e.touches[0].clientX);
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={`${title} - ${s.caption}`}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="h-full w-full flex-shrink-0 object-cover object-top"
            />
          ))}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-foreground shadow-md backdrop-blur hover:bg-card hover:text-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-foreground shadow-md backdrop-blur hover:bg-card hover:text-primary transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-3">
        <p className="truncate text-sm font-medium text-foreground">
          {slides[index].caption}
        </p>
        <div className="flex flex-shrink-0 items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to screenshot ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-5 bg-primary" : "w-1.5 bg-primary/30 hover:bg-primary/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-secondary">
    <div className="container mx-auto px-4">
      <SectionHeading title="Projects" subtitle="Things I've built" />

      <div className="flex flex-col gap-8 max-w-3xl mx-auto">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i === 0 ? 0 : 0.1 }}
            className="group relative bg-card rounded-2xl border border-border overflow-hidden card-shadow hover:card-shadow-hover transition-all"
          >
            {/* Gradient header strip */}
            <div className={`h-2 w-full bg-gradient-to-r ${p.color}`} />

            <div className="p-6">
              {/* 1. Heading + repository links */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between mb-4">
                <h3 className="font-display font-semibold text-foreground text-lg">
                  {p.title}
                </h3>

                {p.fullStack ? (
                  <div className="flex gap-2 flex-shrink-0">
                    {/* Frontend Repository */}
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View frontend repository"
                      title="Frontend Repository"
                      className="px-3 py-2 rounded-lg bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors text-xs font-medium flex items-center gap-1.5"
                    >
                      Frontend
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {/* Backend Repository */}
                    <a
                      href={p.backend}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View backend repository"
                      title="Backend Repository"
                      className="px-3 py-2 rounded-lg bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors text-xs font-medium flex items-center gap-1.5"
                    >
                      Backend
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : (
                  /* GitHub button for other projects */
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title} on GitHub`}
                    title="View on GitHub"
                    className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors flex-shrink-0"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>

              {/* 2. Screenshot slideshow (only for projects that have one) */}
              {p.slides && <ProjectSlideshow slides={p.slides} title={p.title} />}

              {/* 3. Description */}
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {p.desc}
              </p>

              {/* 4. Tech tags */}
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;