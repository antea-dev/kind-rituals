import { motion } from "framer-motion";

const memberships = [
  {
    name: "The Ritual Membership",
    price: "$185",
    cadence: "/ month",
    description:
      "A monthly facial membership designed for consistent skin health, calm maintenance, and a more luminous baseline.",
    features: [
      "One signature facial every month",
      "Priority booking access",
      "Preferred pricing on add-on rituals",
    ],
    href: "#ritual-membership",
    featured: false,
  },
  {
    name: "The Atelier Membership",
    price: "$320",
    cadence: "/ month",
    description:
      "A more tailored membership pairing advanced treatments with ongoing guidance for visibly supported skin.",
    features: [
      "One advanced treatment each month",
      "Personalized skincare plan updates",
      "Priority booking and concierge support",
    ],
    href: "#atelier-membership",
    featured: true,
  },
  {
    name: "The Residence Membership",
    price: "$460",
    cadence: "/ month",
    description:
      "An elevated wellness-facing plan for clients who want deeper treatment continuity and highly considered care.",
    features: [
      "Two restorative studio visits monthly",
      "Seasonal skin plan refinement",
      "Early access to limited appointments",
    ],
    href: "#residence-membership",
    featured: false,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.82,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function MembershipSection() {
  return (
    <section
      id="memberships"
      className="bg-[#efe7dc] text-stone-900"
      aria-labelledby="membership-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          custom={0.05}
          className="max-w-3xl"
        >
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
            Memberships
          </p>

          <h2
            id="membership-heading"
            className="max-w-[11ch] font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[4.5rem]"
          >
            Ongoing skincare, shaped with intention.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {memberships.map((membership, index) => (
            <motion.article
              key={membership.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              custom={0.12 + index * 0.08}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className={`flex min-h-136 flex-col rounded-[1.9rem] border p-7 shadow-[0_24px_70px_rgba(100,82,65,0.08)] sm:p-8 ${
                membership.featured
                  ? "border-stone-900/10 bg-stone-900 text-stone-50"
                  : "border-white/60 bg-white/55 text-stone-900"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={`text-[0.72rem] uppercase tracking-[0.34em] ${
                      membership.featured ? "text-stone-300" : "text-stone-500"
                    }`}
                  >
                    {membership.featured ? "Most Considered" : "Membership"}
                  </p>

                  <h3 className="mt-5 max-w-[12ch] font-serif text-[2.1rem] leading-[1.04] tracking-[-0.04em] sm:text-[2.4rem]">
                    {membership.name}
                  </h3>
                </div>

                <div
                  className={`rounded-full px-4 py-2 text-[0.68rem] uppercase tracking-[0.28em] ${
                    membership.featured
                      ? "border border-white/15 bg-white/10 text-stone-100"
                      : "border border-stone-900/10 bg-white/60 text-stone-700"
                  }`}
                >
                  {membership.featured ? "Signature" : "Studio"}
                </div>
              </div>

              <div className="mt-10 flex items-end gap-2">
                <span className="font-serif text-[3.5rem] leading-none tracking-tighter sm:text-[4rem]">
                  {membership.price}
                </span>
                <span
                  className={`pb-2 text-sm ${
                    membership.featured ? "text-stone-300" : "text-stone-500"
                  }`}
                >
                  {membership.cadence}
                </span>
              </div>

              <p
                className={`mt-6 max-w-[34ch] text-sm leading-7 sm:text-[0.98rem] sm:leading-8 ${
                  membership.featured ? "text-stone-200" : "text-stone-600"
                }`}
              >
                {membership.description}
              </p>

              <ul className="mt-8 space-y-4">
                {membership.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-3 text-sm leading-7 sm:text-[0.98rem] ${
                      membership.featured ? "text-stone-100" : "text-stone-700"
                    }`}
                  >
                    <span
                      className={`mt-3 h-1.5 w-1.5 rounded-full ${
                        membership.featured ? "bg-stone-200" : "bg-stone-400"
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href={membership.href}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`mt-auto inline-flex items-center justify-center rounded-full px-6 py-4 text-[0.74rem] uppercase tracking-[0.28em] ${
                  membership.featured
                    ? "bg-white text-stone-900"
                    : "border border-stone-900 bg-stone-900 text-stone-50 hover:bg-transparent hover:text-stone-900"
                }`}
              >
                Choose Membership
              </motion.a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
