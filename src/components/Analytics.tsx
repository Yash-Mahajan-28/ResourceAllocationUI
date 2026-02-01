import React, { useContext } from 'react';
import { ChevronLeft, TrendingUp, Calendar, Building2, Clock } from 'lucide-react';
import { AppContext } from '../App';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const usageData = [
  { name: 'Mon', bookings: 12 },
  { name: 'Tue', bookings: 19 },
  { name: 'Wed', bookings: 15 },
  { name: 'Thu', bookings: 22 },
  { name: 'Fri', bookings: 28 },
  { name: 'Sat', bookings: 8 },
  { name: 'Sun', bookings: 5 },
];

const resourceTypeData = [
  { name: 'Hall', value: 30, color: '#0F766E' },
  { name: 'Meeting', value: 25, color: '#2DD4BF' },
  { name: 'Lab', value: 20, color: '#2563EB' },
  { name: 'Turf', value: 15, color: '#D97706' },
  { name: 'Auditorium', value: 10, color: '#059669' },
];

const weeklyDemandData = [
  { week: 'Week 1', demand: 45 },
  { week: 'Week 2', demand: 52 },
  { week: 'Week 3', demand: 48 },
  { week: 'Week 4', demand: 61 },
];

export function Analytics() {
  const { navigateTo } = useContext(AppContext);

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm flex items-center gap-3">
        <button
          onClick={() => navigateTo('admin-dashboard')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="flex-1 font-semibold text-[#111827]">Analytics</h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0F766E] to-[#14B8A6] rounded-xl flex items-center justify-center mb-3">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-semibold text-[#111827] mb-1">24</div>
            <div className="text-sm text-[#6B7280]">Total Resources</div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#3B82F6] rounded-xl flex items-center justify-center mb-3">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div className="text-2xl font-semibold text-[#111827] mb-1">156</div>
            <div className="text-sm text-[#6B7280]">This Month</div>
          </div>
        </div>

        {/* Weekly Usage Bar Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-[#0F766E]" />
            <h3 className="font-semibold text-[#111827]">Weekly Usage</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                }}
              />
              <Bar dataKey="bookings" fill="#0F766E" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Resource Types Pie Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="font-semibold text-[#111827] mb-4">Resource Types</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie
                  data={resourceTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {resourceTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {resourceTypeData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-[#6B7280]">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-[#111827]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Demand Line Chart */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-[#0F766E]" />
            <h3 className="font-semibold text-[#111827]">Monthly Demand</h3>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weeklyDemandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                }}
              />
              <Line type="monotone" dataKey="demand" stroke="#0F766E" strokeWidth={3} dot={{ fill: '#0F766E', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
