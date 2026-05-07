const testimonials = [
  {
    quote:
      "Every appointment feels like a reset. My skin looks clearer and calmer, but more than that, I leave feeling noticeably lighter.",
    name: "Amelia Hart",
    detail: "Monthly facial client",
  },
  {
    quote:
      "The treatments are incredibly considered. Nothing feels rushed, and the results always look healthy, refined, and completely natural.",
    name: "Sofia Bennett",
    detail: "Barrier repair program",
  },
  {
    quote:
      "It is the rare combination of clinical expertise and true wellbeing. The space, the touch, and the ritual all feel beautifully intentional.",
    name: "Elena Moore",
    detail: "LED infusion client",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#f6efe7] text-stone-900"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="max-w-3xl">
          <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
            Client Notes
          </p>

          <h2
            id="testimonials-heading"
            className="max-w-[11ch] font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[4.4rem]"
          >
            A quieter kind of luxury, felt in every treatment.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group flex min-h-88 flex-col rounded-[1.75rem] border border-white/60 bg-white/55 p-7 shadow-[0_20px_55px_rgba(104,84,65,0.07)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/70 sm:p-8"
            >
              <span className="text-[2.6rem] leading-none text-stone-300 transition-colors duration-300 group-hover:text-stone-400">
                "
              </span>

              <p className="mt-6 max-w-[30ch] font-serif text-[1.45rem] leading-[1.45] tracking-[-0.02em] text-stone-800">
                {testimonial.quote}
              </p>

              <div className="mt-auto pt-10">
                <p className="text-[0.78rem] uppercase tracking-[0.32em] text-stone-900">
                  {testimonial.name}
                </p>
                <p className="mt-3 text-sm text-stone-500">
                  {testimonial.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
