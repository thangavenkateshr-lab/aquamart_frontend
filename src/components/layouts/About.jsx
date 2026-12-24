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
            <span className="font-bold tracking-[4px] text-cyan-400">THE AQUAMART DIFFERENCE</span>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">Why Choose Aquamart?</h2>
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
                <span className="text-5xl font-black text-cyan-400/25 transition group-hover:text-cyan-400">{item.number}</span>
                <h3 className="mt-6 text-lg font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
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

    </main>
  );
};

export default About;
