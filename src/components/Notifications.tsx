import React, { useContext } from 'react';
import { ChevronLeft, CheckCircle, XCircle, Clock, Calendar } from 'lucide-react';
import { AppContext } from '../App';
import { BottomNavigation } from './BottomNavigation';

const notifications = [
  {
    id: 1,
    type: 'approved',
    message: 'Your booking for Conference Hall A has been approved',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'pending',
    message: 'Booking request for Sports Turf is pending approval',
    timestamp: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'rejected',
    message: 'Your booking for Computer Lab 1 was declined. Slot already booked.',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'reminder',
    message: 'Reminder: Your booking for Meeting Room B2 starts in 1 hour',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: 5,
    type: 'approved',
    message: 'Your booking for Main Auditorium has been confirmed',
    timestamp: '2 days ago',
    read: true,
  },
];

export function Notifications() {
  const { navigateTo } = useContext(AppContext);

  const getIconAndColor = (type: string) => {
    switch (type) {
      case 'approved':
        return { icon: CheckCircle, bg: 'bg-[#D1FAE5]', color: 'text-[#059669]' };
      case 'rejected':
        return { icon: XCircle, bg: 'bg-[#FEE2E2]', color: 'text-[#DC2626]' };
      case 'pending':
        return { icon: Clock, bg: 'bg-[#FEF3C7]', color: 'text-[#D97706]' };
      case 'reminder':
        return { icon: Calendar, bg: 'bg-[#DBEAFE]', color: 'text-[#2563EB]' };
      default:
        return { icon: CheckCircle, bg: 'bg-gray-100', color: 'text-gray-600' };
    }
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm">
        <h1 className="font-semibold text-[#111827] text-center">Notifications</h1>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24">
        <div className="space-y-3">
          {notifications.map((notification) => {
            const { icon: Icon, bg, color } = getIconAndColor(notification.type);
            return (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all relative ${
                  !notification.read ? 'ring-2 ring-[#0F766E]/20' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#111827] leading-relaxed mb-1">{notification.message}</p>
                    <p className="text-xs text-[#9CA3AF]">{notification.timestamp}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-[#0F766E] rounded-full flex-shrink-0 mt-2" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentScreen="notifications" />
    </div>
  );
}
