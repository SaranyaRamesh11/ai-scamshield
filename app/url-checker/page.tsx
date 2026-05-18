"use client";

import { useState } from "react";

export default function URLCheckerPage() {

  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [risk, setRisk] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {

    if (!url) return;

    setLoading(true);
    setResult("");
    setRisk("");

    setTimeout(() => {

      const suspiciousWords = [
        "login",
        "verify",
        "bank",
        "secure",
        "bonus",
        "free",
        "gift",
        "crypto",
        "otp",
      ];

      let score = 0;

      suspiciousWords.forEach((word) => {
        if (url.toLowerCase().includes(word)) {
          score += 15;
        }
      });

      let level = "SAFE";

      if (score >= 45) {
        level = "HIGH";
      } else if (score >= 20) {
        level = "MEDIUM";
      }

      setRisk(level);

      setResult(`
URL Analysis Complete

Risk Level: ${level}

Threat Score: ${score}%

Detected Indicators:
${score > 0
  ? "- Suspicious phishing-related keywords detected"
  : "- No major phishing indicators found"}

Safety Recommendation:
- Avoid entering passwords on suspicious websites
- Verify official domains carefully
- Enable two-factor authentication
      `);

      setLoading(false);

    }, 1800);
  };

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden flex items-center justify-center px-4">

      {/* Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 w-full max-w-3xl border border-gray-800 bg-gray-900/40 rounded-3xl p-10 backdrop-blur-xl">

        <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Fake URL Detector
        </h1>

        <p className="text-center text-gray-400 mt-4">
          Detect phishing websites and malicious URLs instantly.
        </p>

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste suspicious URL here..."
          className="w-full mt-8 rounded-2xl bg-black border border-gray-700 p-5 text-lg outline-none focus:border-cyan-500 transition duration-300"
        />

        <button
          onClick={handleCheck}
          className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-semibold text-lg hover:scale-[1.02] transition duration-300"
        >
          Scan URL
        </button>

        {loading && (
          <div className="mt-6 text-center text-cyan-400 animate-pulse">
            Scanning suspicious domain...
          </div>
        )}

        {result && (

          <div
            className={`mt-8 rounded-2xl p-6 whitespace-pre-line border ${
              risk === "HIGH"
                ? "border-red-500/40 bg-red-500/10"
                : risk === "MEDIUM"
                ? "border-yellow-500/40 bg-yellow-500/10"
                : "border-green-500/40 bg-green-500/10"
            }`}
          >

            <div
              className={`mb-4 inline-block px-4 py-2 rounded-full border font-semibold animate-pulse ${
                risk === "HIGH"
                  ? "bg-red-500/20 text-red-400 border-red-500/30"
                  : risk === "MEDIUM"
                  ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                  : "bg-green-500/20 text-green-400 border-green-500/30"
              }`}
            >
              {risk === "HIGH"
                ? "⚠ HIGH RISK"
                : risk === "MEDIUM"
                ? "⚠ MEDIUM RISK"
                : "✅ SAFE"}
            </div>

            {result}

          </div>

        )}

      </div>

    </main>
  );
}