
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    description: "Building a better world for aquarium lovers.",
  },
  {
    name: "Sarah Williams",
    role: "Aquatic Specialist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
    description: "Passionate about aquatic life and fish care.",
  },
  {
    name: "David Miller",
    role: "Operations Manager",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
    description: "Making every customer experience special.",
  },
  {
    name: "Emily Brown",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
    description: "Creating beautiful aquarium experiences.",
  },
];

const features = [
  {
    number: "01",
    title: "Healthy Aquatic Life",
    description:
      "We focus on providing carefully selected aquatic life for your aquarium.",
  },
  {
    number: "02",
    title: "Quality Assurance",
    description:
      "Quality-focused products and a reliable shopping experience.",
  },
  {
    number: "03",
    title: "Reliable Delivery",
    description:
      "A smooth ordering experience with convenient delivery options.",
  },
  {
    number: "04",
    title: "Customer First",
    description:
      "We care about aquarium enthusiasts and their aquatic companions.",
  },
];

const About = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#03111F] text-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(3,17,31,0.98), rgba(3,17,31,0.72), rgba(3,17,31,0.35)), url('https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1800')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#03111F] via-transparent to-[#03111F]/30" />

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute right-[12%] top-32 h-40 w-40 rounded-full bg-cyan-400/10 blur-[80px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm font-semibold tracking-wider text-cyan-300">
              DISCOVER AQUAMART
            </span>

            <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Bringing The
              <span className="block text-cyan-400">
                Ocean Closer
              </span>
              To Your Home.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              At Aquamart, we believe every aquarium tells a beautiful
              story. Explore aquatic life, discover quality products
              and create your own underwater world with us.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#our-story"
                className="rounded-xl bg-cyan-400 px-7 py-4 font-bold text-[#03111F] transition hover:bg-cyan-300"
              >
                Explore Our Story
              </a>

              <a
                href="#our-team"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Meet Our Team
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* OUR STORY */}
      <section id="our-story" className="px-6 py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-cyan-400/10 blur-2xl" />

            <img
              src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=1000"
              alt="Beautiful underwater aquarium"
              className="relative h-[420px] w-full rounded-3xl border border-cyan-400/20 object-cover shadow-2xl"
            />

            <div className="absolute -bottom-7 -right-4 rounded-2xl border border-cyan-400/20 bg-[#0A2033] p-6 shadow-xl sm:right-6">
              <span className="mb-2 block text-4xl font-black text-cyan-400">
                AQUAMART
              </span>
              <p className="text-lg font-bold">
                Explore Aquatic Life
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Your underwater journey starts here.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="font-bold tracking-[4px] text-cyan-400">
              OUR STORY
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              More Than Just
              <span className="text-cyan-400">
                {" "}An Aquarium Store.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-slate-400">
              Aquamart is built for people who love the beauty of
              aquatic life. Our goal is to make aquarium shopping
              simple, enjoyable and accessible for everyone.
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              From discovering different fish varieties to finding
              essential aquarium products, we want to make your
              underwater journey memorable.
            </p>

            <div className="mt-8 border-l-4 border-cyan-400 pl-5">
              <p className="font-semibold text-cyan-300">
                Your trusted aquarium shopping destination.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <span className="font-bold tracking-[4px] text-cyan-400">
              THE AQUAMART DIFFERENCE
            </span>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Why Choose Aquamart?
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -10 }}
                className="group rounded-2xl border border-white/10 bg-[#0A2033] p-7 transition hover:border-cyan-400/50"
              >
                <span className="text-5xl font-black text-cyan-400/25 transition group-hover:text-cyan-400">
                  {item.number}
                </span>

                <h3 className="mt-6 text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-7 h-[2px] w-10 bg-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section id="our-team" className="bg-[#071A2B] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <span className="font-bold tracking-[4px] text-cyan-400">
              THE PEOPLE BEHIND AQUAMART
            </span>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Meet Our Team
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              A passionate team working together to make every
              aquarium experience special.
            </p>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -12 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0A2033] transition hover:border-cyan-400/50"
              >
                <div className="relative h-72 overflow-hidden">

                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#03111F] via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5">
                    <span className="text-xs font-bold tracking-[3px] text-cyan-300">
                      AQUAMART TEAM
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold transition group-hover:text-cyan-400">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-cyan-400">
                    {member.role}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden px-6 py-28">

        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <span className="mb-7 block text-sm font-bold tracking-[5px] text-cyan-400">
            START YOUR JOURNEY
          </span>

          <h2 className="text-4xl font-black sm:text-6xl">
            Create Your Own
            <span className="block text-cyan-400">
              Underwater World.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl leading-8 text-slate-400">
            Discover beautiful aquatic life and bring the magic
            of the underwater world into your home with Aquamart.
          </p>

          <a
            href="/"
            className="mt-10 inline-flex rounded-xl bg-cyan-400 px-9 py-4 font-bold text-[#03111F] transition hover:scale-105 hover:bg-cyan-300"
          >
            Explore Products
          </a>
        </motion.div>

      </section>

    </main>
  );
};

export default About;
