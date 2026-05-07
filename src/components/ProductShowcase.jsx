import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const products = [
  {
    name: "Silk Renewal Serum",
    category: "Barrier Support",
    description:
      "A cushioning treatment serum that replenishes hydration while refining tone and softness.",
    href: "#silk-renewal-serum",
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Velvet Cleansing Balm",
    category: "Daily Ritual",
    description:
      "A sensorial first cleanse that melts away the day with a velvety finish and calm luminosity.",
    href: "#velvet-cleansing-balm",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Cellular Mist Essence",
    category: "Hydration Veil",
    description:
      "A featherlight essence mist designed to refresh, soften, and restore a dewy editorial glow.",
    href: "#cellular-mist-essence",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Nocturne Recovery Cream",
    category: "Night Treatment",
    description:
      "A rich overnight cream that cocoons the skin in comfort and supports visible recovery by morning.",
    href: "#nocturne-recovery-cream",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ProductShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [24, -18]);
  const railY = useTransform(scrollYProgress, [0, 1], [18, -14]);

  return (
    <section
      ref={sectionRef}
      id="products"
      className="overflow-hidden bg-[#efe6db] text-stone-900"
      aria-labelledby="product-showcase-heading"
    >
      <div className="mx-auto max-w-[384 px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <motion.div
          style={{ y: titleY }}
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.06}
          className="mb-14 max-w-4xl lg:mb-16"
        >
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
            Product Showcase
          </p>

          <h2
            id="product-showcase-heading"
            className="max-w-[9ch] font-serif text-5xl leading-[0.94] tracking-tighter text-stone-900 sm:text-6xl md:text-7xl lg:text-[6.5rem]"
          >
            Campaign-worthy essentials for luminous skin.
          </h2>
        </motion.div>

        <motion.div
          style={{ y: railY }}
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          custom={0.16}
          className="-mr-5 overflow-x-auto pb-6 pr-5 snap-x snap-mandatory sm:-mr-8 sm:pr-8 lg:-mr-12 lg:pr-12"
        >
          <div className="flex w-max gap-5 sm:gap-6">
            {products.map((product, index) => (
              <motion.article
                key={product.name}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="group w-76 shrink-0 snap-start overflow-hidden rounded-4xl border border-white/55 bg-white/45 shadow-[0_28px_80px_rgba(102,82,62,0.1)] backdrop-blur-sm sm:w-[24rem] lg:w-md"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-92 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] sm:h-112 lg:h-128"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(48,34,20,0.16))]" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/50 bg-white/20 px-4 py-2 text-[0.62rem] uppercase tracking-[0.3em] text-white backdrop-blur-sm sm:left-7 sm:top-7">
                    {product.category}
                  </div>
                </div>

                <div className="flex min-h-60 flex-col p-6 sm:min-h-64 sm:p-7 lg:p-8">
                  <h3 className="max-w-[10ch] font-serif text-[2rem] leading-none tracking-[-0.04em] text-stone-900 sm:text-[2.35rem] lg:text-[2.6rem]">
                    {product.name}
                  </h3>

                  <p className="mt-4 max-w-[28ch] text-sm leading-7 text-stone-600 sm:text-[0.98rem] sm:leading-8">
                    {product.description}
                  </p>

                  <motion.a
                    href={product.href}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="mt-auto inline-flex items-center gap-3 pt-8 text-[0.72rem] uppercase tracking-[0.3em] text-stone-900"
                  >
                    View Product
                    <span
                      className={`block h-px bg-stone-900 transition-all duration-300 ${
                        index === 0 ? "w-10" : "w-8 group-hover:w-10"
                      }`}
                    />
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
