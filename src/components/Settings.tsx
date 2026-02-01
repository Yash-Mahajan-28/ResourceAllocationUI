import React, { useState, useContext } from 'react';
import { ChevronLeft, Bell, Lock, Building2, LogOut, ChevronRight } from 'lucide-react';
import { AppContext } from '../App';

export function Settings() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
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
        <h1 className="flex-1 font-semibold text-[#111827]">Settings</h1>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-8">
        {/* Notifications Section */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[#6B7280] mb-3 px-2">PREFERENCES</h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div>
                  <p className="font-medium text-[#111827]">Notifications</p>
                  <p className="text-sm text-[#6B7280]">Enable push notifications</p>
                </div>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-12 h-7 rounded-full transition-all relative ${
                  notificationsEnabled ? 'bg-[#0F766E]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${
                    notificationsEnabled ? 'left-6' : 'left-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Account Section */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[#6B7280] mb-3 px-2">ACCOUNT</h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <button className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors border-b border-gray-100">
              <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#0F766E]" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-[#111827]">Change Password</p>
                <p className="text-sm text-[#6B7280]">Update your password</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
            </button>

            <button className="w-full flex items-center gap-3 px-4 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors">
              <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-[#0F766E]" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-[#111827]">Organisation Details</p>
                <p className="text-sm text-[#6B7280]">Manage your organisation</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[#6B7280] mb-3 px-2">ABOUT</h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="px-4 py-4 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#6B7280]">App Version</p>
                <p className="text-sm font-medium text-[#111827]">1.0.0</p>
              </div>
            </div>
            <div className="px-4 py-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-[#6B7280]">Terms & Privacy</p>
                <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => navigateTo('login')}
          className="w-full bg-white rounded-2xl shadow-sm hover:shadow-md active:scale-[0.98] transition-all flex items-center gap-3 px-4 py-4"
        >
          <div className="w-10 h-10 bg-[#FEE2E2] rounded-xl flex items-center justify-center">
            <LogOut className="w-5 h-5 text-[#DC2626]" />
          </div>
          <span className="font-medium text-[#DC2626]">Logout</span>
        </button>
      </div>
    </div>
  );
}
