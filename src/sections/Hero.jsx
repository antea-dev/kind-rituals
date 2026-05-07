import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const textReveal = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function LuxuryHero({
  imageSrc = "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
  imageAlt = "Editorial skincare studio portrait",
}) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const accentY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8f3ec_0%,#f2ebe2_45%,#ece3d8_100%)] text-stone-900"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.75),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(214,196,175,0.24),transparent_32%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-5 pb-14 pt-32 sm:px-8 md:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-2xl"
        >
          <motion.p
            custom={0.1}
            variants={textReveal}
            className="mb-6 text-[0.72rem] uppercase tracking-[0.38em] text-stone-500"
          >
            Advanced Skin Rituals
          </motion.p>

          <motion.h1
            custom={0.2}
            variants={textReveal}
            className="max-w-[11ch] font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-stone-900 sm:text-6xl md:text-7xl lg:text-[6.3rem]"
          >
            Quiet luxury for radiant skin.
          </motion.h1>

          <motion.p
            custom={0.35}
            variants={textReveal}
            className="mt-7 max-w-xl text-base leading-7 text-stone-600 sm:text-lg"
          >
            Bespoke treatments, considered product rituals, and a studio
            experience designed to feel calm, precise, and beautifully
            unhurried.
          </motion.p>

          <motion.div
            custom={0.5}
            variants={textReveal}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <motion.a
              href="#booking"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center justify-center rounded-full bg-stone-900 px-7 py-4 text-[0.74rem] uppercase tracking-[0.28em] text-stone-50"
            >
              Book Treatment
            </motion.a>

            <motion.a
              href="#products"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center justify-center rounded-full border border-stone-900/15 bg-white/45 px-7 py-4 text-[0.74rem] uppercase tracking-[0.28em] text-stone-900 backdrop-blur-sm"
            >
              Explore Products
            </motion.a>
          </motion.div>
        </motion.div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <motion.div
            style={{ y: accentY }}
            aria-hidden="true"
            className="absolute -left-4 top-8 hidden h-32 w-32 rounded-full border border-white/50 bg-white/35 blur-[1px] sm:block lg:left-8"
          />

          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.1,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full max-w-md sm:max-w-xl lg:max-w-136"
          >
            <div className="absolute inset-0 translate-x-6 translate-y-6 rounded-4xl bg-white/35 blur-2xl" />

            <div className="relative overflow-hidden rounded-4xl border border-white/50 bg-white/30 shadow-[0_30px_80px_rgba(92,76,60,0.16)] backdrop-blur-sm">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-4xl w-full object-cover sm:h-136 lg:h-168"
              />

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(62,45,28,0.14))]" />

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 sm:p-7">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.34em] text-white/70">
                    Studio Signature
                  </p>
                  <p className="mt-2 font-serif text-2xl text-white sm:text-[2rem]">
                    Tailored facial rituals
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
