import { motion } from "framer-motion";

const treatments = [
  {
    name: "Sculpting Radiance Facial",
    description:
      "A contouring facial ritual designed to refine tone, awaken circulation, and restore luminous balance.",
    duration: "75 minutes",
    href: "#sculpting-radiance",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Barrier Repair Therapy",
    description:
      "A deeply soothing treatment focused on hydration, recovery, and strengthening delicate, sensitized skin.",
    duration: "60 minutes",
    href: "#barrier-repair",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Clarifying Enzyme Ritual",
    description:
      "Gentle resurfacing and detoxifying care to smooth texture, brighten complexion, and reset congested skin.",
    duration: "50 minutes",
    href: "#clarifying-enzyme",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Restorative LED Infusion",
    description:
      "An advanced wellness-led session pairing calming touch with restorative light therapy for visible clarity.",
    duration: "45 minutes",
    href: "#led-infusion",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function FeaturedTreatments() {
  return (
    <section
      id="treatments"
      className="bg-[#f4ede4] text-stone-900"
      aria-labelledby="featured-treatments-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={0.05}
          className="mb-14 max-w-2xl lg:mb-16"
        >
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
            Featured Treatments
          </p>

          <h2
            id="featured-treatments-heading"
            className="font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[4.3rem]"
          >
            Elevated treatment rituals for skin that feels renewed.
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {treatments.map((treatment, index) => (
            <motion.article
              key={treatment.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.12 + index * 0.08}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="group overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/50 shadow-[0_22px_60px_rgba(106,86,68,0.08)] backdrop-blur-sm"
            >
              <div className="overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <div className="flex min-h-72 flex-col p-6 sm:p-7">
                <p className="text-[0.68rem] uppercase tracking-[0.32em] text-stone-500">
                  {treatment.duration}
                </p>

                <h3 className="mt-4 font-serif text-[1.85rem] leading-[1.08] tracking-[-0.03em] text-stone-900">
                  {treatment.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-[0.98rem]">
                  {treatment.description}
                </p>

                <motion.a
                  href={treatment.href}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="mt-auto inline-flex items-center gap-3 pt-8 text-[0.72rem] uppercase tracking-[0.3em] text-stone-900"
                >
                  Discover Treatment
                  <span className="block h-px w-8 bg-stone-900 transition-all duration-300 group-hover:w-10" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
