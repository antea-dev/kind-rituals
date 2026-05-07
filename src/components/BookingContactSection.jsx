const openingHours = [
  { day: "Monday", hours: "10:00 - 18:00" },
  { day: "Tuesday", hours: "10:00 - 18:00" },
  { day: "Wednesday", hours: "11:00 - 19:00" },
  { day: "Thursday", hours: "11:00 - 19:00" },
  { day: "Friday", hours: "10:00 - 17:00" },
  { day: "Saturday", hours: "By appointment" },
  { day: "Sunday", hours: "Closed" },
];

export default function BookingContactSection() {
  return (
    <section
      id="booking"
      className="bg-[#f5eee6] text-stone-900"
      aria-labelledby="booking-contact-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="rounded-4xl border border-white/60 bg-white/60 p-7 shadow-[0_24px_70px_rgba(99,80,61,0.08)] backdrop-blur-sm sm:p-8 lg:p-10">
            <p className="mb-5 text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
              Book A Visit
            </p>

            <h2
              id="booking-contact-heading"
              className="max-w-[11ch] font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-stone-900 sm:text-5xl lg:text-[4.2rem]"
            >
              Reserve a treatment with calm, considered ease.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-600 sm:text-[0.98rem] sm:leading-8">
              Share a few details and our studio will follow up with the most
              suitable treatment options, availability, and any preparation
              guidance for your visit.
            </p>

            <form className="mt-10 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Full Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm text-stone-900 outline-none transition duration-300 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white"
                  />
                </label>

                <label className="block">
                  <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm text-stone-900 outline-none transition duration-300 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white"
                  />
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Phone
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-2xl border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm text-stone-900 outline-none transition duration-300 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white"
                  />
                </label>

                <label className="block">
                  <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Treatment Interest
                  </span>
                  <select
                    name="treatment"
                    defaultValue=""
                    className="w-full rounded-2xl border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm text-stone-900 outline-none transition duration-300 focus:border-stone-400 focus:bg-white"
                  >
                    <option value="" disabled>
                      Select a treatment
                    </option>
                    <option value="signature-facial">Signature Facial</option>
                    <option value="barrier-repair">
                      Barrier Repair Therapy
                    </option>
                    <option value="led-infusion">LED Infusion</option>
                    <option value="membership">Membership Consultation</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                  Preferred Date
                </span>
                <input
                  type="date"
                  name="date"
                  className="w-full rounded-2xl border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm text-stone-900 outline-none transition duration-300 focus:border-stone-400 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-3 block text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                  Notes
                </span>
                <textarea
                  name="notes"
                  rows="5"
                  placeholder="Tell us about your skin goals, preferred times, or any questions."
                  className="w-full resize-none rounded-[1.6rem] border border-stone-200 bg-[#fcfaf7] px-5 py-4 text-sm leading-7 text-stone-900 outline-none transition duration-300 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-stone-900 px-7 py-4 text-[0.74rem] uppercase tracking-[0.28em] text-stone-50 transition duration-300 hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Request Booking
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-4xl border border-white/60 bg-white/45 p-7 shadow-[0_24px_70px_rgba(99,80,61,0.06)] backdrop-blur-sm sm:p-8 lg:p-10">
              <p className="text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
                Studio Details
              </p>

              <div className="mt-8 space-y-7">
                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Address
                  </p>
                  <p className="mt-3 font-serif text-2xl leading-tight text-stone-900">
                    18 Mercer Court
                    <br />
                    New York, NY 10012
                  </p>
                </div>

                <div>
                  <p className="text-[0.72rem] uppercase tracking-[0.28em] text-stone-500">
                    Contact
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-600 sm:text-[0.98rem]">
                    hello@skinatelier.com
                    <br />
                    +1 (212) 555-0184
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-4xl border border-white/60 bg-white/45 p-7 shadow-[0_24px_70px_rgba(99,80,61,0.06)] backdrop-blur-sm sm:p-8 lg:p-10">
              <p className="text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
                Opening Hours
              </p>

              <div className="mt-8 space-y-4">
                {openingHours.map((entry) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between gap-4 border-b border-stone-200/80 pb-4 text-sm text-stone-700 sm:text-[0.98rem]"
                  >
                    <span>{entry.day}</span>
                    <span className="text-stone-500">{entry.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-4xl border border-dashed border-stone-300/80 bg-[#f9f5ef] p-7 sm:p-8 lg:p-10">
              <p className="text-[0.72rem] uppercase tracking-[0.36em] text-stone-500">
                Studio Location
              </p>

              <div className="mt-6 flex min-h-64 items-center justify-center rounded-3xl border border-white/70 bg-[linear-gradient(135deg,#f4ede4_0%,#efe5d8_100%)] text-center">
                <iframe
                  className="mt-6 h-64 w-full rounded-3xl border border-white/70 grayscale hover:grayscale-0 transition duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Zagreb+Croatia&z=13&output=embed"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
