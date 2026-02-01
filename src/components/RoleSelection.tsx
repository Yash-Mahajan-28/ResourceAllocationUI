import React, { useState, useContext } from 'react';
import { ChevronLeft, Building2, User, CheckCircle } from 'lucide-react';
import { AppContext } from '../App';

export function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'user' | null>(null);
  const { navigateTo, setUserRole } = useContext(AppContext);

  const handleContinue = () => {
    if (selectedRole) {
      setUserRole(selectedRole);
      navigateTo('login');
    }
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 flex items-center">
        <button
          onClick={() => navigateTo('onboarding')}
          className="p-2 hover:bg-gray-100 rounded-xl active:scale-95 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-[#111827]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-4">
        <h1 className="text-2xl font-semibold text-[#111827] mb-8 text-center">Select Your Role</h1>

        <div className="space-y-4">
          {/* Admin Card */}
          <button
            onClick={() => setSelectedRole('admin')}
            className={`w-full bg-white rounded-2xl p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.08)] hover:shadow-lg active:scale-[0.98] transition-all ${
              selectedRole === 'admin' ? 'ring-2 ring-[#0F766E]' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#111827] mb-1">Organisation Admin</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  Manage resources, approve bookings, and view analytics for your organisation.
                </p>
              </div>
              {selectedRole === 'admin' && (
                <CheckCircle className="w-6 h-6 text-[#0F766E] flex-shrink-0" fill="#0F766E" />
              )}
            </div>
          </button>

          {/* User Card */}
          <button
            onClick={() => setSelectedRole('user')}
            className={`w-full bg-white rounded-2xl p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.08)] hover:shadow-lg active:scale-[0.98] transition-all ${
              selectedRole === 'user' ? 'ring-2 ring-[#0F766E]' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-2xl flex items-center justify-center flex-shrink-0">
                <User className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold text-[#111827] mb-1">User / Student</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">
                  Browse and book available resources for your needs quickly and easily.
                </p>
              </div>
              {selectedRole === 'user' && (
                <CheckCircle className="w-6 h-6 text-[#0F766E] flex-shrink-0" fill="#0F766E" />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-4 pb-8">
        <button
          onClick={handleContinue}
          disabled={!selectedRole}
          className={`w-full py-4 rounded-[14px] font-medium transition-all ${
            selectedRole
              ? 'bg-[#0F766E] text-white hover:bg-[#0d6860] active:scale-[0.98] shadow-md'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
