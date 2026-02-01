import React, { useContext } from 'react';
import { Menu, Bell, Building2, Clock, Calendar, TrendingUp, Plus, Settings, List, FileText } from 'lucide-react';
import { AppContext } from '../App';

const statsData = [
  { label: 'Total Resources', value: '24', icon: Building2, color: 'from-[#0F766E] to-[#14B8A6]' },
  { label: 'Pending Requests', value: '8', icon: Clock, color: 'from-[#D97706] to-[#F59E0B]' },
  { label: 'Today Bookings', value: '15', icon: Calendar, color: 'from-[#2563EB] to-[#3B82F6]' },
  { label: 'Utilization', value: '78%', icon: TrendingUp, color: 'from-[#059669] to-[#10B981]' },
];

const quickActions = [
  { label: 'Add Resource', icon: Plus, screen: 'add-resource' as const, color: 'bg-[#0F766E]' },
  { label: 'Manage Resources', icon: List, screen: 'manage-resources' as const, color: 'bg-[#2563EB]' },
  { label: 'View Requests', icon: FileText, screen: 'booking-requests' as const, color: 'bg-[#D97706]' },
  { label: 'Analytics', icon: TrendingUp, screen: 'analytics' as const, color: 'bg-[#059669]' },
];

export function AdminDashboard() {
  const { navigateTo } = useContext(AppContext);

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Top Bar */}
      <div className="px-4 py-4 bg-white shadow-sm flex items-center justify-between">
        <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <Menu className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="font-semibold text-[#111827]">Admin Dashboard</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo('notifications')}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative"
          >
            <Bell className="w-6 h-6 text-[#111827]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full" />
          </button>
          <button
            onClick={() => navigateTo('settings')}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Settings className="w-6 h-6 text-[#111827]" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-8">
        {/* Welcome Section */}
        <div className="px-4 pt-6 pb-4">
          <h2 className="text-2xl font-semibold text-[#111827] mb-1">Welcome back, Admin!</h2>
          <p className="text-[#6B7280]">Here's what's happening today</p>
        </div>

        {/* Stats Grid */}
        <div className="px-4 pb-6">
          <div className="grid grid-cols-2 gap-3">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
                  <stat.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div className="text-2xl font-semibold text-[#111827] mb-1">{stat.value}</div>
                <div className="text-sm text-[#6B7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-6">
          <h3 className="text-lg font-semibold text-[#111827] mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => navigateTo(action.screen)}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex flex-col items-center gap-3"
              >
                <div className={`w-14 h-14 ${action.color} rounded-2xl flex items-center justify-center`}>
                  <action.icon className="w-7 h-7 text-white" strokeWidth={2} />
                </div>
                <span className="text-sm font-medium text-[#111827] text-center">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-[#111827]">Recent Activity</h3>
            <button className="text-sm text-[#0F766E] font-medium hover:underline">View All</button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {[
              { user: 'John Smith', action: 'booked Conference Hall A', time: '10 mins ago' },
              { user: 'Sarah Johnson', action: 'requested Sports Turf', time: '25 mins ago' },
              { user: 'Mike Brown', action: 'cancelled Computer Lab 1', time: '1 hour ago' },
            ].map((activity, index) => (
              <div
                key={index}
                className={`px-4 py-3 flex items-start gap-3 ${
                  index !== 2 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {activity.user.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#111827]">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
