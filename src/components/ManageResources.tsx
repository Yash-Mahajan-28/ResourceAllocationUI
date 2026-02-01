import React, { useContext } from 'react';
import { ChevronLeft, Search, Edit, Trash2, Calendar } from 'lucide-react';
import { AppContext } from '../App';

const resources = [
  { id: 1, name: 'Conference Hall A', category: 'Hall', capacity: 150, location: 'Block A, Floor 3' },
  { id: 2, name: 'Sports Turf', category: 'Turf', capacity: 50, location: 'Sports Complex' },
  { id: 3, name: 'Computer Lab 1', category: 'Lab', capacity: 60, location: 'IT Block, Floor 2' },
  { id: 4, name: 'Meeting Room B2', category: 'Meeting', capacity: 12, location: 'Admin Block' },
  { id: 5, name: 'Main Auditorium', category: 'Auditorium', capacity: 500, location: 'Central Building' },
  { id: 6, name: 'Physics Lab', category: 'Lab', capacity: 40, location: 'Science Block' },
];

export function ManageResources() {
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
        <h1 className="flex-1 font-semibold text-[#111827]">Manage Resources</h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 pt-4 pb-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search resources..."
            className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Resources List */}
      <div className="flex-1 overflow-y-auto px-4 pb-8">
        <div className="space-y-3">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="p-4">
                <div className="flex gap-3 mb-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0F766E]/20 to-[#2DD4BF]/20 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    {getEmoji(resource.category)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#111827] mb-1">{resource.name}</h3>
                    <p className="text-sm text-[#6B7280] mb-1">{resource.location}</p>
                    <p className="text-xs text-[#9CA3AF]">{resource.capacity} people capacity</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 bg-[#F3F4F6] text-[#111827] rounded-xl font-medium text-sm hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" />
                    View Slots
                  </button>
                  <button className="px-4 py-2.5 bg-[#EFF6FF] text-[#2563EB] rounded-xl hover:bg-[#DBEAFE] active:scale-95 transition-all">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-2.5 bg-[#FEF2F2] text-[#DC2626] rounded-xl hover:bg-[#FEE2E2] active:scale-95 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
