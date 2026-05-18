"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const pieData = [
  { name: "Phishing", value: 45 },
  { name: "OTP Fraud", value: 25 },
  { name: "Fake Jobs", value: 15 },
  { name: "Crypto Scam", value: 15 },
];

const COLORS = ["#06b6d4", "#a855f7", "#ec4899", "#22c55e"];

const barData = [
  { month: "Jan", attacks: 120 },
  { month: "Feb", attacks: 210 },
  { month: "Mar", attacks: 180 },
  { month: "Apr", attacks: 290 },
  { month: "May", attacks: 350 },
  { month: "Jun", attacks: 410 },
];

export default function CyberDashboard() {

  return (
    <section className="px-8 pb-24">

      <div className="border border-gray-800 rounded-3xl p-10 bg-gray-900/40 backdrop-blur-xl">

        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Cybersecurity Analytics Dashboard
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Pie Chart */}
          <div className="border border-gray-800 rounded-2xl p-6 bg-black/30">

            <h3 className="text-2xl font-bold mb-6 text-cyan-400">
              Scam Categories
            </h3>

            <div className="h-[300px]">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >

                    {pieData.map((entry, index) => (

                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* Bar Chart */}
          <div className="border border-gray-800 rounded-2xl p-6 bg-black/30">

            <h3 className="text-2xl font-bold mb-6 text-purple-400">
              Monthly Threat Activity
            </h3>

            <div className="h-[300px]">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={barData}>

                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />

                  <XAxis dataKey="month" stroke="#aaa" />

                  <YAxis stroke="#aaa" />

                  <Tooltip />

                  <Bar
                    dataKey="attacks"
                    fill="#06b6d4"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* Analytics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">

          <div className="border border-cyan-500/20 rounded-2xl p-6 bg-cyan-500/5">

            <h3 className="text-4xl font-bold text-cyan-400">
              89%
            </h3>

            <p className="mt-3 text-gray-400">
              Scam Detection Accuracy
            </p>

          </div>

          <div className="border border-purple-500/20 rounded-2xl p-6 bg-purple-500/5">

            <h3 className="text-4xl font-bold text-purple-400">
              24/7
            </h3>

            <p className="mt-3 text-gray-400">
              AI Threat Monitoring
            </p>

          </div>

          <div className="border border-pink-500/20 rounded-2xl p-6 bg-pink-500/5">

            <h3 className="text-4xl font-bold text-pink-400">
              50K+
            </h3>

            <p className="mt-3 text-gray-400">
              Scams Prevented
            </p>

          </div>

          <div className="border border-green-500/20 rounded-2xl p-6 bg-green-500/5">

            <h3 className="text-4xl font-bold text-green-400">
              AI
            </h3>

            <p className="mt-3 text-gray-400">
              Real-Time Intelligence
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}