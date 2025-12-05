import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";


export default function Dashboard() {
  // Monthly data Jan -> Dec for sales/users/revenue
  const monthly = [
    { name: "Jan", sales: 4000, users: 2400, revenue: 4200 },
    { name: "Feb", sales: 3200, users: 2000, revenue: 3500 },
    { name: "Mar", sales: 5200, users: 9800, revenue: 5300 },
    { name: "Apr", sales: 4800, users: 3908, revenue: 4900 },
    { name: "May", sales: 5890, users: 4800, revenue: 6100 },
    { name: "Jun", sales: 6490, users: 3800, revenue: 6700 },
    { name: "Jul", sales: 7000, users: 4300, revenue: 7200 },
    { name: "Aug", sales: 7600, users: 5000, revenue: 7900 },
    { name: "Sep", sales: 8200, users: 5200, revenue: 8600 },
    { name: "Oct", sales: 9000, users: 6000, revenue: 9500 },
    { name: "Nov", sales: 9800, users: 6600, revenue: 10300 },
    { name: "Dec", sales: 11000, users: 7600, revenue: 11800 },
  ];

  // Pie chart datasets (requested palettes)
  const pieRedYellowPurple = [
    { name: "Masala", value: 45 },
    { name: "Pickles", value: 25 },
    { name: "Snacks", value: 20 },
    { name: "Other", value: 10 },
  ];
  const pieYellowBlueVioletPurple = [
    { name: "Online", value: 55 },
    { name: "Retail", value: 25 },
    { name: "Wholesale", value: 12 },
    { name: "Others", value: 8 },
  ];

  // Colors per request
  const COLORS_PIE_1 = ["#FF3B30", "#FFD700", "#6A0DAD", "#C0C0C0"]; // red, yellow, purple, platinum fallback
  const COLORS_PIE_2 = ["#FFD700", "#1E90FF", "#8A2BE2", "#5B21B6"]; // yellow, blue, violet, purple

  // Table data (sample)
  const topCustomers = [
    { id: 1, name: "Ravi Kumar", city: "Vijayawada", orders: 32, total: "₹12,450" },
    { id: 2, name: "Sita Devi", city: "Hyderabad", orders: 24, total: "₹9,800" },
    { id: 3, name: "Mahesh", city: "Guntur", orders: 18, total: "₹7,250" },
    { id: 4, name: "Anita", city: "Visakhapatnam", orders: 12, total: "₹4,900" },
    { id: 5, name: "Rakesh", city: "Tirupati", orders: 8, total: "₹2,400" },
  ];

 return (
  <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
    {/* Container that covers the whole page area */}
<div className="p-6 bg-[#F4F7FB] min-h-screen transition-all duration-300">

      {/* Header */}
      <div className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">Dashboard Overview</h1>
            <p className="text-sm text-gray-500 mt-1">
              Comprehensive view — Sales, Users, Revenue and top customers.
            </p>
          </div>

          {/* Search + profile */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                placeholder="Search..."
                className="w-72 pl-10 pr-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm focus:ring-2 focus:ring-yellow-300 focus:outline-none"
              />
              <svg
                className="w-4 h-4 absolute left-3 top-2.5 text-gray-400"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M9.5 3a6.5 6.5 0 105.2 10.6l4.8 4.8 1.4-1.4-4.8-4.8A6.5 6.5 0 009.5 3zM4 9.5A5.5 5.5 0 119.5 15 5.5 5.5 0 014 9.5z"
                />
              </svg>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 rounded-full bg-white/60 border border-white/40 shadow-sm">
                🔔
              </button>

              <div className="flex items-center gap-2">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  className="w-9 h-9 rounded-full border-2 border-white shadow"
                />
                <div className="hidden md:block text-right">
                  <div className="text-sm font-medium text-gray-800">Super Admin</div>
                  <div className="text-xs text-green-600">Online</div>
                </div>
              </div>
            </div>
          </div>
        </div>

          {/* TOP 4 CARDS (glossy platinum look) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-lg p-6">
              <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-gradient-to-tr from-yellow-300/30 to-transparent filter blur-3xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm text-gray-500">Total Users</h3>
                  <p className="mt-2 text-2xl font-bold text-gray-900">8,245</p>
                </div>
                <div className="p-3 rounded-full bg-yellow-100/60 border border-yellow-200 shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" fill="#B45309" />
                  </svg>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-400">+5.2% since last month</div>
            </div>

            {/* Card 2 */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg p-6">
              <div className="absolute -top-8 -left-8 w-40 h-40 rounded-full bg-gradient-to-br from-green-200/30 to-transparent filter blur-3xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm text-gray-500">New Orders</h3>
                  <p className="mt-2 text-2xl font-bold text-gray-900">1,245</p>
                </div>
                <div className="p-3 rounded-full bg-green-50/80 border border-green-100 shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M3 6h18" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-400">2.1% conversion rate</div>
            </div>

            {/* Card 3 */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg p-6">
              <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full bg-gradient-to-br from-indigo-100/30 to-transparent filter blur-3xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm text-gray-500">Revenue</h3>
                  <p className="mt-2 text-2xl font-bold text-gray-900">₹4,87,200</p>
                </div>
                <div className="p-3 rounded-full bg-indigo-50/80 border border-indigo-100 shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4v16" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-400">+12.4% revenue growth</div>
            </div>

            {/* Card 4 */}
            <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg p-6">
              <div className="absolute -bottom-10 -left-10 w-52 h-52 rounded-full bg-gradient-to-br from-pink-100/30 to-transparent filter blur-3xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm text-gray-500">Growth</h3>
                  <p className="mt-2 text-2xl font-bold text-gray-900">+24%</p>
                </div>
                <div className="p-3 rounded-full bg-pink-50/80 border border-pink-100 shadow-sm">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14" stroke="#BE185D" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-400">Quarterly target exceeded</div>
            </div>
          </div>

          {/* Charts Row 1: Sales Trend (left) + User Growth (right) */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Trend - Line */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">Sales Trend (Jan - Dec)</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthly} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e8e8e8" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip wrapperStyle={{ borderRadius: 8 }} />
                    <Legend />
                    <Line type="monotone" dataKey="sales" stroke="#FF3B30" strokeWidth={3} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="revenue" stroke="#FFD700" strokeWidth={2} dot={false} strokeDasharray="4 2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* User Growth - Bar */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-700 mb-4">User Growth (Jan - Dec)</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthly} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip wrapperStyle={{ borderRadius: 8 }} />
                    <Bar dataKey="users" fill="#1E90FF" barSize={18} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Charts Row 2: Revenue Growth (full width) */}
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-700">Revenue Growth (Jan - Dec)</h2>
              <div className="text-sm text-gray-500">Yearly overview</div>
            </div>

            <div className="mt-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthly} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6B7280" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#6B7280" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f1" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip wrapperStyle={{ borderRadius: 8 }} />
                  <Area type="monotone" dataKey="revenue" stroke="#4B5563" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Two Pie Charts Row */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie 1: red, yellow, purple, platinum */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-700">Product Share</h3>
                <div className="text-sm text-gray-500">Distribution by category</div>
              </div>

              <div className="mt-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/2 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieRedYellowPurple} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                        {pieRedYellowPurple.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS_PIE_1[index % COLORS_PIE_1.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex-1">
                  {pieRedYellowPurple.map((p, idx) => (
                    <div key={p.name} className="flex items-center gap-3 py-2">
                      <span
                        style={{ background: COLORS_PIE_1[idx], width: 18, height: 18 }}
                        className="rounded-full inline-block"
                      />
                      <div>
                        <div className="font-medium text-gray-700">{p.name}</div>
                        <div className="text-sm text-gray-400">{p.value}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pie 2: yellow, blue, violet, purple */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-700">Sales Channel</h3>
                <div className="text-sm text-gray-500">Online vs Retail vs Wholesale</div>
              </div>

              <div className="mt-6 flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/2 h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieYellowBlueVioletPurple} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                        {pieYellowBlueVioletPurple.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS_PIE_2[index % COLORS_PIE_2.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex-1">
                  {pieYellowBlueVioletPurple.map((p, idx) => (
                    <div key={p.name} className="flex items-center gap-3 py-2">
                      <span
                        style={{ background: COLORS_PIE_2[idx], width: 18, height: 18 }}
                        className="rounded-full inline-block"
                      />
                      <div>
                        <div className="font-medium text-gray-700">{p.name}</div>
                        <div className="text-sm text-gray-400">{p.value}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Table - Platinum Glossy Look */}
          <div className="mt-8">
            <div className="bg-gradient-to-b from-white/70 to-gray-50 rounded-2xl p-6 shadow-2xl border border-white/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-700">Top Customers</h3>
                <div className="text-sm text-gray-500">Recent orders & totals</div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full border-separate" style={{ borderSpacing: "0 12px" }}>
                  <thead>
                    <tr className="text-left">
                      <th className="pl-6 py-2 text-sm text-gray-500">Customer</th>
                      <th className="py-2 text-sm text-gray-500">City</th>
                      <th className="py-2 text-sm text-gray-500">Orders</th>
                      <th className="pr-6 py-2 text-sm text-gray-500 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCustomers.map((c, i) => (
                      <tr key={c.id} className="bg-white/80 rounded-lg">
                        <td className="pl-6 py-4 align-middle">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700 border border-white shadow">
                              {c.name.split(" ").map(n => n[0]).join("").slice(0,2)}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">{c.name}</div>
                              <div className="text-xs text-gray-400">Customer ID: {1000 + c.id}</div>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 text-sm text-gray-700">{c.city}</td>

                        <td className="py-4 text-sm text-gray-700">{c.orders}</td>

                        <td className="pr-6 py-4 text-sm text-gray-800 text-right font-medium">{c.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table footer / summary */}
              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div>Showing top {topCustomers.length} customers</div>
                <div>Total revenue: <span className="font-semibold text-gray-800">₹1,24,300</span></div>
              </div>
            </div>
          </div>

          {/* Small footer spacing */}
          <div className="h-10" />
        </div>
      </div>
    </div>
  );
}
