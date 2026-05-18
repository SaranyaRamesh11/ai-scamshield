"use client";

import { useEffect, useState } from "react";

const threats = [
  "⚠ Phishing URL detected from fakebank-login.com",
  "⚠ Telegram investment scam identified",
  "⚠ Fake UPI payment request blocked",
  "⚠ Suspicious OTP fraud detected",
  "⚠ Crypto giveaway scam reported",
  "⚠ Fake job recruitment scam detected",
  "⚠ AI voice impersonation threat flagged",
];

export default function LiveFeed() {

  const [feed, setFeed] = useState<string[]>([]);

  useEffect(() => {

    const interval = setInterval(() => {

      const randomThreat =
        threats[Math.floor(Math.random() * threats.length)];

      setFeed((prev) => [randomThreat, ...prev.slice(0, 4)]);

    }, 2500);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="mt-12 border border-gray-800 rounded-3xl p-6 bg-gray-900/40">

      <h2 className="text-3xl font-bold mb-6 text-cyan-400">
        Live Threat Feed
      </h2>

      <div className="space-y-4">

        {feed.map((item, index) => (

          <div
            key={index}
            className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 animate-pulse"
          >
            {item}
          </div>

        ))}

      </div>

    </div>
  );
}