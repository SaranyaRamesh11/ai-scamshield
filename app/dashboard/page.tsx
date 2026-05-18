"use client";

import { useEffect, useState } from "react";

const threats = [
  {
    type: "Phishing Email",
    risk: "High",
    location: "India",
  },
  {
    type: "Fake Banking SMS",
    risk: "Critical",
    location: "USA",
  },
  {
    type: "Crypto Scam",
    risk: "Medium",
    location: "UK",
  },
  {
    type: "OTP Fraud",
    risk: "High",
    location: "Canada",
  },
  {
    type: "Fake Job Offer",
    risk: "Medium",
    location: "Australia",
  },
];

export default function DashboardPage() {
  const [liveThreats, setLiveThreats] = useState(threats);

  useEffect(() => {
    const interval = setInterval(() => {
      const shuffled = [...threats].sort(() => Math.random() - 0.5);
      setLiveThreats(shuffled);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">

      <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Threat Intelligence Dashboard
      </h1>

      <p className="text-center text-gray-400 mt-4 text-lg">
        Live monitoring of global scam and phishing activity.
      </p>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mt-14">

        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8">
          <h2 className="text-4xl font-bold text-red-400">12,847</h2>
          <p className="mt-3 text-gray-300">
            Threats Detected Today
          </p>
        </div>

        <div className="rounded-3xl border border-cyan-500/30 bg-cyan-500/10 p-8">
          <h2 className="text-4xl font-bold text-cyan-400">98.2%</h2>
          <p className="mt-3 text-gray-300">
            AI Detection Accuracy
          </p>
        </div>

        <div className="rounded-3xl border border-purple-500/30 bg-purple-500/10 p-8">
          <h2 className="text-4xl font-bold text-purple-400">24/7</h2>
          <p className="mt-3 text-gray-300">
            Real-Time Monitoring
          </p>
        </div>

      </div>

      {/* LIVE THREATS */}
      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-8">
          Live Threat Feed
        </h2>

        <div className="space-y-6">

          {liveThreats.map((threat, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6 flex items-center justify-between hover:border-cyan-500 transition duration-300"
            >

              <div>
                <h3 className="text-2xl font-semibold">
                  {threat.type}
                </h3>

                <p className="text-gray-400 mt-2">
                  Location: {threat.location}
                </p>
              </div>

              <div
                className={`px-5 py-2 rounded-full font-bold ${
                  threat.risk === "Critical"
                    ? "bg-red-500/20 text-red-400"
                    : threat.risk === "High"
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-yellow-500/20 text-yellow-400"
                }`}
              >
                {threat.risk}
              </div>

            </div>
          ))}

        </div>

      </div>

    </main>
  );
}