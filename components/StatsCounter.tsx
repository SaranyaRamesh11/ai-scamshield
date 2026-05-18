"use client";

import { useEffect, useState } from "react";

export default function StatsCounter() {

  const [threats, setThreats] = useState(0);
  const [urls, setUrls] = useState(0);
  const [frauds, setFrauds] = useState(0);
  const [detections, setDetections] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setThreats((prev) => {
        if (prev < 12847) return prev + 97;
        return prev;
      });

      setUrls((prev) => {
        if (prev < 58291) return prev + 231;
        return prev;
      });

      setFrauds((prev) => {
        if (prev < 9421) return prev + 53;
        return prev;
      });

      setDetections((prev) => {
        if (prev < 21476) return prev + 121;
        return prev;
      });

    }, 40);

    return () => clearInterval(interval);

  }, []);

  return (
    <section className="px-8 pb-24">

      <div className="grid md:grid-cols-4 gap-6">

        {/* Card 1 */}
        <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900/40 text-center hover:border-cyan-500 transition duration-300">

          <h2 className="text-4xl font-extrabold text-cyan-400">
            {threats.toLocaleString()}+
          </h2>

          <p className="mt-4 text-gray-400">
            Threats Blocked
          </p>

        </div>

        {/* Card 2 */}
        <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900/40 text-center hover:border-purple-500 transition duration-300">

          <h2 className="text-4xl font-extrabold text-purple-400">
            {urls.toLocaleString()}+
          </h2>

          <p className="mt-4 text-gray-400">
            URLs Scanned
          </p>

        </div>

        {/* Card 3 */}
        <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900/40 text-center hover:border-pink-500 transition duration-300">

          <h2 className="text-4xl font-extrabold text-pink-400">
            {frauds.toLocaleString()}+
          </h2>

          <p className="mt-4 text-gray-400">
            Fraud Alerts
          </p>

        </div>

        {/* Card 4 */}
        <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900/40 text-center hover:border-green-500 transition duration-300">

          <h2 className="text-4xl font-extrabold text-green-400">
            {detections.toLocaleString()}+
          </h2>

          <p className="mt-4 text-gray-400">
            AI Detections
          </p>

        </div>

      </div>

    </section>
  );
}