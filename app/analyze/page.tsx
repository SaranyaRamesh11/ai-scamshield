"use client";
import { Copy } from "lucide-react";


import { useState } from "react";

import { toast } from "sonner";

export default function AnalyzePage() {

  const [input, setInput] = useState("");

  const [result, setResult] = useState("");

  const [loading, setLoading] = useState(false);

  const [riskScore, setRiskScore] = useState(0);

  const handleAnalyze = async () => {

    if (!input) {

      toast.error("Please enter a suspicious message");

      return;
    }

    setLoading(true);

    setResult("");

    setRiskScore(0);

    try {

      const res = await fetch("/api/analyze", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          input,
        }),

      });

      const data = await res.json();

      setResult(data.result);

      toast.success("Threat analyzed successfully");

      const match = data.result.match(/(\d+)%/);

      if (match) {

        setRiskScore(Number(match[1]));
      }

    } catch (error) {

      toast.error("AI analysis failed");

      setResult("AI analysis failed.");

    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl border border-gray-800 bg-gray-900/40 rounded-3xl p-10">

        <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Scam Analyzer
        </h1>

        <p className="text-center text-gray-400 mt-4 text-lg">
          Paste suspicious messages or phishing links for AI-powered fraud analysis.
        </p>

        <div className="flex justify-center">

          <button
            onClick={() =>
              setInput(
                "URGENT: Your bank account will be blocked immediately. Click this link and verify your OTP now."
              )
            }
            className="mt-8 px-8 py-4 rounded-2xl border border-gray-700 hover:border-cyan-500 transition duration-300 text-lg"
          >
            Try Example Scam
          </button>

        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste suspicious message or URL here..."
          className="w-full mt-10 h-60 rounded-3xl bg-black border border-gray-700 p-8 text-xl outline-none focus:border-cyan-500"
        />

        <button
          disabled={loading}
          onClick={handleAnalyze}
          className={`w-full mt-8 py-5 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-600 font-bold text-2xl transition duration-300 ${
            loading
              ? "opacity-50 cursor-not-allowed"
              : "hover:scale-[1.01]"
          }`}
        >
          {loading
            ? "Analyzing..."
            : "Analyze Threat"}
        </button>

        {loading && (
          <div className="mt-8 text-center text-cyan-400 animate-pulse text-lg">
            AI is analyzing potential threats...
          </div>
        )}

        {/* RISK METER */}
        {riskScore > 0 && (

          <div className="mt-10">

            <div className="flex justify-between mb-3">

              <span className="text-2xl font-semibold">
                Scam Probability
              </span>

              <span
                className={`text-2xl font-bold ${
                  riskScore > 70
                    ? "text-red-400"
                    : riskScore > 40
                    ? "text-yellow-400"
                    : "text-green-400"
                }`}
              >
                {riskScore}%
              </span>

            </div>

            <div className="w-full h-6 bg-gray-800 rounded-full overflow-hidden">

              <div
                className={`h-full transition-all duration-700 ${
                  riskScore > 70
                    ? "bg-red-500"
                    : riskScore > 40
                    ? "bg-yellow-500"
                    : "bg-green-500"
                }`}
                style={{
                  width: `${riskScore}%`,
                }}
              />

            </div>

          </div>

        )}

        {/* RESULT */}
        {result && (

          <div
            className={`mt-10 rounded-3xl p-8 whitespace-pre-line border ${
              result.toLowerCase().includes("high")
                ? "border-red-500/40 bg-red-500/10"
                : result.toLowerCase().includes("medium")
                ? "border-yellow-500/40 bg-yellow-500/10"
                : "border-green-500/40 bg-green-500/10"
            }`}
          >

            <div
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-lg ${
                result.toLowerCase().includes("high")
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : result.toLowerCase().includes("medium")
                  ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                  : "bg-green-500/20 text-green-400 border border-green-500/30"
              }`}
            >
              {result.toLowerCase().includes("high")
                ? "⚠ HIGH RISK"
                : result.toLowerCase().includes("medium")
                ? "⚠ MEDIUM RISK"
                : "✅ SAFE"}
            </div>

           <div className="mt-8 text-xl leading-10 text-gray-200">
  {result}
</div>

<button
  onClick={() => {
    navigator.clipboard.writeText(result);
    toast.success("Analysis copied");
  }}
  className="mt-6 flex items-center gap-3 px-6 py-3 rounded-2xl bg-gray-800 hover:bg-gray-700 transition duration-300"
>
  <Copy size={20} />
  Copy Analysis
</button>

          </div>

        )}

      </div>

    </main>
  );
}