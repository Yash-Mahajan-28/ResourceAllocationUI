import React, { useContext, useState } from 'react';
import { ChevronLeft, Share2, MapPin, Users, Wifi, Monitor, AirVent, Coffee, Calendar } from 'lucide-react';
import { AppContext } from '../App';

const timeSlots = [
  { time: '9:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '12:00 PM', available: true },
  { time: '1:00 PM', available: false },
  { time: '2:00 PM', available: true },
  { time: '3:00 PM', available: true },
  { time: '4:00 PM', available: false },
  { time: '5:00 PM', available: true },
];

const dates = [
  { day: 'Mon', date: 15 },
  { day: 'Tue', date: 16 },
  { day: 'Wed', date: 17 },
  { day: 'Thu', date: 18 },
  { day: 'Fri', date: 19 },
  { day: 'Sat', date: 20 },
  { day: 'Sun', date: 21 },
];

export function ResourceDetails() {
  const { navigateTo, selectedResource } = useContext(AppContext);
  const [selectedDate, setSelectedDate] = useState(17);

  if (!selectedResource) return null;

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Image Banner */}
      <div className="relative h-48 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] flex items-center justify-center">
        <div className="text-6xl">
          {selectedResource.category === 'Hall' && '🏛️'}
          {selectedResource.category === 'Turf' && '⚽'}
          {selectedResource.category === 'Lab' && '🔬'}
          {selectedResource.category === 'Meeting' && '💼'}
          {selectedResource.category === 'Auditorium' && '🎭'}
        </div>
        <button
          onClick={() => navigateTo('home')}
          className="absolute top-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-[#111827]" />
        </button>
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Share2 className="w-5 h-5 text-[#111827]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Details Card */}
        <div className="bg-white rounded-t-3xl -mt-6 relative z-10 shadow-lg">
          <div className="px-4 pt-6 pb-4">
            <h1 className="text-2xl font-semibold text-[#111827] mb-4">{selectedResource.name}</h1>

            {/* Info Rows */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-[#6B7280]">
                <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF]">Location</p>
                  <p className="text-sm font-medium text-[#111827]">{selectedResource.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[#6B7280]">
                <div className="w-10 h-10 bg-[#F3F4F6] rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#0F766E]" />
                </div>
                <div>
                  <p className="text-xs text-[#9CA3AF]">Capacity</p>
                  <p className="text-sm font-medium text-[#111827]">{selectedResource.capacity} people</p>
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[#111827] mb-3">Facilities</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Wifi, label: 'WiFi' },
                  { icon: Monitor, label: 'Projector' },
                  { icon: AirVent, label: 'AC' },
                  { icon: Coffee, label: 'Refreshments' },
                ].map((facility, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 bg-[#F3F4F6] rounded-xl"
                  >
                    <facility.icon className="w-4 h-4 text-[#0F766E]" />
                    <span className="text-sm text-[#111827]">{facility.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[#111827] mb-2">Description</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                A well-equipped {selectedResource.category.toLowerCase()} perfect for your needs. Features modern
                amenities and comfortable seating arrangements for productive sessions.
              </p>
            </div>

            {/* Available Slots Section */}
            <div>
              <h3 className="text-sm font-semibold text-[#111827] mb-3">Available Slots</h3>

              {/* Date Strip */}
              <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
                {dates.map((date) => (
                  <button
                    key={date.date}
                    onClick={() => setSelectedDate(date.date)}
                    className={`flex-shrink-0 w-14 py-2 rounded-xl text-center transition-all ${
                      selectedDate === date.date
                        ? 'bg-[#0F766E] text-white shadow-md'
                        : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-xs mb-1">{date.day}</div>
                    <div className="font-semibold">{date.date}</div>
                  </button>
                ))}
              </div>

              {/* Time Slots Grid */}
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot, index) => (
                  <button
                    key={index}
                    disabled={!slot.available}
                    className={`py-3 rounded-xl text-sm font-medium transition-all ${
                      slot.available
                        ? 'bg-[#D1FAE5] text-[#065F46] hover:bg-[#A7F3D0] active:scale-95'
                        : 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button
          onClick={() => navigateTo('booking-form')}
          className="w-full py-4 bg-[#0F766E] text-white rounded-[14px] font-medium hover:bg-[#0d6860] active:scale-[0.98] transition-all shadow-md"
        >
          Book Now
        </button>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
