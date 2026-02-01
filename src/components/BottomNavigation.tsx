import React, { useContext } from 'react';
import { Home, Calendar, Bell, User } from 'lucide-react';
import { AppContext, Screen } from '../App';

interface BottomNavigationProps {
  currentScreen: 'home' | 'booking-history' | 'notifications' | 'profile';
}

export function BottomNavigation({ currentScreen }: BottomNavigationProps) {
  const { navigateTo } = useContext(AppContext);

  const navItems = [
    { id: 'home' as Screen, label: 'Home', icon: Home },
    { id: 'booking-history' as Screen, label: 'Bookings', icon: Calendar },
    { id: 'notifications' as Screen, label: 'Notifications', icon: Bell },
    { id: 'profile' as Screen, label: 'Profile', icon: User },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[72px] bg-white border-t border-gray-200 px-4 flex items-center justify-around">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;

        return (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            className="flex flex-col items-center gap-1 py-2 px-4 transition-colors"
          >
            <div
              className={`p-2 rounded-xl transition-all ${
                isActive ? 'bg-[#CCFBF1]' : 'hover:bg-gray-100'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? 'text-[#0F766E]' : 'text-[#6B7280]'}`}
                strokeWidth={2}
              />
            </div>
            <span
              className={`text-xs font-medium ${
                isActive ? 'text-[#0F766E]' : 'text-[#6B7280]'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
