"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Unboxing", views: 4500 },
  { name: "Gaming", views: 8200 },
  { name: "Shorts", views: 12000 },
  { name: "Funny Tech", views: 6100 },
  { name: "Popular", views: 9900 },
];

export default function ChannelAnalytics() {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 mt-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        📊 Channel Analytics
      </h2>

      {/* Key Fix: Give parent div a fixed height */}
      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#374151" />
            <YAxis stroke="#374151" />
            <Tooltip />
            <Bar dataKey="views" fill="#ef4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
