import React, { useState, useContext } from 'react';
import { Calendar, MapPin, Users, Clock, X } from 'lucide-react';
import { AppContext } from '../App';
import { BottomNavigation } from './BottomNavigation';

const bookingsData = {
  upcoming: [
    {
      id: 1,
      resourceName: 'Conference Hall A',
      date: 'Feb 18, 2026',
      time: '10:00 AM - 12:00 PM',
      capacity: 50,
      status: 'Confirmed',
      location: 'Block A, Floor 3',
      category: 'Hall',
    },
    {
      id: 2,
      resourceName: 'Meeting Room B2',
      date: 'Feb 20, 2026',
      time: '2:00 PM - 4:00 PM',
      capacity: 10,
      status: 'Pending',
      location: 'Admin Block',
      category: 'Meeting',
    },
  ],
  past: [
    {
      id: 3,
      resourceName: 'Sports Turf',
      date: 'Jan 25, 2026',
      time: '5:00 PM - 7:00 PM',
      capacity: 22,
      status: 'Completed',
      location: 'Sports Complex',
      category: 'Turf',
    },
    {
      id: 4,
      resourceName: 'Computer Lab 1',
      date: 'Jan 20, 2026',
      time: '9:00 AM - 11:00 AM',
      capacity: 30,
      status: 'Completed',
      location: 'IT Block',
      category: 'Lab',
    },
  ],
  cancelled: [
    {
      id: 5,
      resourceName: 'Main Auditorium',
      date: 'Feb 5, 2026',
      time: '3:00 PM - 5:00 PM',
      capacity: 200,
      status: 'Cancelled',
      location: 'Central Building',
      category: 'Auditorium',
    },
  ],
};

export function BookingHistory() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const { navigateTo } = useContext(AppContext);

  const getEmoji = (category: string) => {
    switch (category) {
      case 'Hall':
        return '🏛️';
      case 'Turf':
        return '⚽';
      case 'Lab':
        return '🔬';
      case 'Meeting':
        return '💼';
      case 'Auditorium':
        return '🎭';
      default:
        return '📍';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-[#D1FAE5] text-[#065F46]';
      case 'Pending':
        return 'bg-[#FEF3C7] text-[#92400E]';
      case 'Completed':
        return 'bg-[#E0E7FF] text-[#3730A3]';
      case 'Cancelled':
        return 'bg-[#FEE2E2] text-[#991B1B]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const currentBookings = bookingsData[activeTab];

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm">
        <h1 className="font-semibold text-[#111827] text-center">My Bookings</h1>
      </div>

      {/* Tabs */}
      <div className="px-4 pt-4 pb-3 bg-white">
        <div className="flex gap-2 bg-[#F3F4F6] rounded-xl p-1">
          {(['upcoming', 'past', 'cancelled'] as const).map((tab) => (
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

      {/* Bookings List */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24">
        {currentBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="text-6xl mb-4">📅</div>
            <p className="text-[#9CA3AF]">No {activeTab} bookings</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-4">
                  <div className="flex gap-3 mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#0F766E]/20 to-[#2DD4BF]/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                      {getEmoji(booking.category)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[#111827] mb-1">{booking.resourceName}</h3>
                      <span className={`inline-block px-3 py-1 rounded-lg text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <Calendar className="w-4 h-4 text-[#0F766E]" />
                      <span>{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <Clock className="w-4 h-4 text-[#0F766E]" />
                      <span>{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <MapPin className="w-4 h-4 text-[#0F766E]" />
                      <span>{booking.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <Users className="w-4 h-4 text-[#0F766E]" />
                      <span>{booking.capacity} people</span>
                    </div>
                  </div>
                </div>

                {activeTab === 'upcoming' && (
                  <div className="border-t border-gray-100 px-4 py-3 flex gap-2">
                    <button className="flex-1 py-2.5 bg-[#FEF2F2] text-[#DC2626] rounded-xl font-medium text-sm hover:bg-[#FEE2E2] active:scale-95 transition-all">
                      Cancel
                    </button>
                    <button className="flex-1 py-2.5 bg-[#0F766E] text-white rounded-xl font-medium text-sm hover:bg-[#0d6860] active:scale-95 transition-all">
                      Reschedule
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentScreen="booking-history" />
    </div>
  );
}
