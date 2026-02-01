import React, { useContext } from 'react';
import { User as UserIcon, Calendar, HelpCircle, LogOut, ChevronRight, Mail, Building } from 'lucide-react';
import { AppContext } from '../App';
import { BottomNavigation } from './BottomNavigation';

export function Profile() {
  const { navigateTo, userRole } = useContext(AppContext);

  const menuItems = [
    { icon: UserIcon, label: 'Edit Profile', action: () => {} },
    { icon: Calendar, label: 'My Bookings', action: () => navigateTo('booking-history') },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: LogOut, label: 'Logout', action: () => navigateTo('login'), danger: true },
  ];

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm">
        <h1 className="font-semibold text-[#111827] text-center">Profile</h1>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] px-4 pt-8 pb-12">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <UserIcon className="w-12 h-12 text-[#0F766E]" strokeWidth={2} />
          </div>
          <h2 className="text-xl font-semibold text-white mb-1">John Doe</h2>
          <div className="flex items-center gap-2 text-white/90 text-sm mb-2">
            <Mail className="w-4 h-4" />
            <span>john.doe@university.edu</span>
          </div>
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <Building className="w-4 h-4" />
            <span>Stanford University</span>
          </div>
          {userRole === 'admin' && (
            <div className="mt-3 px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
              Admin
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-8 mb-4">
        <div className="bg-white rounded-2xl shadow-lg p-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-semibold text-[#0F766E] mb-1">12</div>
            <div className="text-xs text-[#6B7280]">Total Bookings</div>
          </div>
          <div className="text-center border-l border-r border-gray-200">
            <div className="text-2xl font-semibold text-[#D97706] mb-1">3</div>
            <div className="text-xs text-[#6B7280]">Upcoming</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-[#059669] mb-1">9</div>
            <div className="text-xs text-[#6B7280]">Completed</div>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="flex-1 px-4 pb-24">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className={`w-full flex items-center gap-4 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${
                index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className={`w-10 h-10 ${item.danger ? 'bg-[#FEE2E2]' : 'bg-[#F3F4F6]'} rounded-xl flex items-center justify-center`}>
                <item.icon className={`w-5 h-5 ${item.danger ? 'text-[#DC2626]' : 'text-[#0F766E]'}`} />
              </div>
              <span className={`flex-1 text-left font-medium ${item.danger ? 'text-[#DC2626]' : 'text-[#111827]'}`}>
                {item.label}
              </span>
              <ChevronRight className={`w-5 h-5 ${item.danger ? 'text-[#DC2626]' : 'text-[#9CA3AF]'}`} />
            </button>
          ))}
        </div>

        {userRole === 'user' && (
          <button
            onClick={() => {
              navigateTo('role-selection');
            }}
            className="w-full mt-4 py-3 bg-[#0F766E] text-white rounded-xl font-medium hover:bg-[#0d6860] active:scale-[0.98] transition-all"
          >
            Switch to Admin View
          </button>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentScreen="profile" />
    </div>
  );
}
