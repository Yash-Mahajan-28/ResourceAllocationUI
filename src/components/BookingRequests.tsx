import React, { useState, useContext } from 'react';
import { ChevronLeft, User, Calendar, Clock, Users, FileText, Check, X, CalendarCheck } from 'lucide-react';
import { AppContext } from '../App';

const bookingRequests = [
  {
    id: 1,
    userName: 'John Smith',
    userEmail: 'john.smith@university.edu',
    resourceName: 'Conference Hall A',
    purpose: 'Department Meeting',
    date: 'Feb 18, 2026',
    time: '2:00 PM - 4:00 PM',
    capacity: 50,
    status: 'pending',
  },
  {
    id: 2,
    userName: 'Sarah Johnson',
    userEmail: 'sarah.j@university.edu',
    resourceName: 'Sports Turf',
    purpose: 'Football Practice',
    date: 'Feb 20, 2026',
    time: '5:00 PM - 7:00 PM',
    capacity: 22,
    status: 'pending',
  },
  {
    id: 3,
    userName: 'Mike Brown',
    userEmail: 'mike.brown@university.edu',
    resourceName: 'Computer Lab 1',
    purpose: 'Programming Workshop',
    date: 'Feb 19, 2026',
    time: '10:00 AM - 12:00 PM',
    capacity: 30,
    status: 'approved',
  },
  {
    id: 4,
    userName: 'Emily Davis',
    userEmail: 'emily.d@university.edu',
    resourceName: 'Meeting Room B2',
    purpose: 'Project Discussion',
    date: 'Feb 17, 2026',
    time: '3:00 PM - 4:00 PM',
    capacity: 8,
    status: 'rejected',
  },
];

export function BookingRequests() {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const { navigateTo } = useContext(AppContext);

  const filteredRequests = bookingRequests.filter((req) => req.status === activeTab);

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
        <h1 className="flex-1 font-semibold text-[#111827]">Booking Requests</h1>
      </div>

      {/* Tabs */}
      <div className="px-4 pt-4 pb-3 bg-white">
        <div className="flex gap-2 bg-[#F3F4F6] rounded-xl p-1">
          {(['pending', 'approved', 'rejected'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all capitalize ${
                activeTab === tab
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Requests List */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {filteredRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-[#9CA3AF]">No {activeTab} requests</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRequests.map((request) => (
              <div key={request.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4">
                  {/* User Info */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                      {request.userName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#111827]">{request.userName}</h3>
                      <p className="text-sm text-[#6B7280]">{request.userEmail}</p>
                    </div>
                  </div>

                  {/* Resource & Purpose */}
                  <div className="bg-[#F9FAFB] rounded-xl p-3 mb-3">
                    <div className="flex items-start gap-2 mb-2">
                      <FileText className="w-4 h-4 text-[#0F766E] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-xs text-[#9CA3AF] mb-0.5">Purpose</p>
                        <p className="text-sm font-medium text-[#111827]">{request.purpose}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#6B7280] ml-6">for {request.resourceName}</p>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-[#0F766E]" />
                      <span className="text-[#6B7280]">{request.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-[#0F766E]" />
                      <span className="text-[#6B7280]">{request.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm col-span-2">
                      <Users className="w-4 h-4 text-[#0F766E]" />
                      <span className="text-[#6B7280]">{request.capacity} people</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons - Only for pending requests */}
                {request.status === 'pending' && (
                  <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
                    <button className="flex-1 py-2.5 bg-[#FEF2F2] text-[#DC2626] rounded-xl font-medium text-sm hover:bg-[#FEE2E2] active:scale-95 transition-all flex items-center justify-center gap-2">
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                    <button className="px-4 py-2.5 bg-[#F3F4F6] text-[#111827] rounded-xl font-medium text-sm hover:bg-gray-200 active:scale-95 transition-all">
                      <CalendarCheck className="w-4 h-4" />
                    </button>
                    <button className="flex-1 py-2.5 bg-[#0F766E] text-white rounded-xl font-medium text-sm hover:bg-[#0d6860] active:scale-95 transition-all flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
