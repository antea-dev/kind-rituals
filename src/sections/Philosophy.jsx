import { motion } from "framer-motion";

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

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-[#f7f1e9] text-stone-900"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 border-t border-stone-300/60 pt-12 md:gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 lg:pt-16">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            custom={0.05}
            className="max-w-md"
          >
            <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
              Our Philosophy
            </p>

            <h2
              id="philosophy-heading"
              className="font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[4.5rem]"
            >
              Skincare as a slower, more intentional ritual.
            </h2>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            custom={0.18}
            className="max-w-2xl justify-self-end"
          >
            <p className="text-base leading-8 text-stone-600 sm:text-lg sm:leading-9">
              We believe exceptional skin health begins with calm attention.
              Every treatment is designed as a thoughtful pause: precise in
              technique, gentle in pace, and deeply restorative in feeling. Our
              approach blends clinical care with a sense of wellbeing, creating
              rituals that support the skin while allowing the body to soften,
              settle, and return to balance.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
