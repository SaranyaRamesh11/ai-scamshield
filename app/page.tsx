"use client";

import Link from "next/link";

import { motion } from "framer-motion";

export default function Home() {

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* HERO */}

      <section className="flex flex-col items-center justify-center text-center px-4 py-32">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
        >
          Detect Scams Before They Detect You
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-gray-400 text-2xl max-w-3xl leading-10"
        >
          AI-powered cybersecurity platform that protects users from
          phishing attacks, scam messages, malicious links, and online fraud.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-6 mt-12 flex-wrap justify-center"
        >

          <Link
            href="/analyze"
            className="px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-bold text-xl hover:scale-105 transition duration-300"
          >
            Analyze Threat
          </Link>

          <Link
            href="/dashboard"
            className="px-10 py-5 rounded-2xl border border-gray-700 hover:border-cyan-500 font-semibold text-xl transition duration-300"
          >
            View Dashboard
          </Link>

        </motion.div>

      </section>

      {/* STATS */}

      <section className="px-8 pb-24">

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border border-gray-800 rounded-3xl p-10 bg-gray-900/40"
          >
            <h2 className="text-5xl font-extrabold text-cyan-400">
              12K+
            </h2>

            <p className="mt-4 text-gray-400 text-lg">
              Scam threats detected daily
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="border border-gray-800 rounded-3xl p-10 bg-gray-900/40"
          >
            <h2 className="text-5xl font-extrabold text-purple-400">
              98%
            </h2>

            <p className="mt-4 text-gray-400 text-lg">
              AI detection accuracy
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="border border-gray-800 rounded-3xl p-10 bg-gray-900/40"
          >
            <h2 className="text-5xl font-extrabold text-pink-400">
              24/7
            </h2>

            <p className="mt-4 text-gray-400 text-lg">
              Real-time monitoring system
            </p>
          </motion.div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="px-8 pb-32">

        <h2 className="text-5xl font-bold text-center mb-16">
          Core Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              title: "Scam Detection",
              desc: "Analyze phishing links, OTP scams, banking fraud, and malicious messages.",
              color: "text-cyan-400",
            },

            {
              title: "AI Chatbot",
              desc: "Ask cybersecurity questions and receive intelligent safety guidance.",
              color: "text-purple-400",
            },

            {
              title: "Threat Dashboard",
              desc: "Monitor live scam activity and global cyber threat intelligence.",
              color: "text-pink-400",
            },

          ].map((feature, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="border border-gray-800 rounded-3xl p-8 bg-gray-900/40 hover:border-cyan-500 hover:-translate-y-2 transition duration-300"
            >

              <h3 className={`text-3xl font-bold ${feature.color}`}>
                {feature.title}
              </h3>

              <p className="mt-6 text-gray-400 text-lg leading-8">
                {feature.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

    </main>
  );
}