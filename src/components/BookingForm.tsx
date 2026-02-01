import React, { useState, useContext } from 'react';
import { ChevronLeft, Calendar, Clock, Users, FileText, CheckSquare } from 'lucide-react';
import { AppContext } from '../App';

export function BookingForm() {
  const { navigateTo, selectedResource } = useContext(AppContext);
  const [formData, setFormData] = useState({
    date: '',
    timeSlot: '',
    purpose: '',
    capacity: 1,
    notes: '',
    agreeToRules: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('booking-confirmation');
  };

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Header */}
      <div className="px-4 py-4 bg-white shadow-sm flex items-center gap-3">
        <button
          onClick={() => navigateTo('resource-details')}
          className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-[#111827]" />
        </button>
        <h1 className="flex-1 font-semibold text-[#111827]">Booking Details</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto pb-24">
        <div className="px-4 pt-6 space-y-5">
          {/* Resource Info */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-[#9CA3AF] mb-1">Booking for</p>
            <p className="font-semibold text-[#111827]">{selectedResource?.name}</p>
          </div>

          {/* Date Picker */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Select Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Time Slot */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Time Slot</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <select
                value={formData.timeSlot}
                onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all appearance-none"
                required
              >
                <option value="">Select time slot</option>
                <option value="9:00 AM - 10:00 AM">9:00 AM - 10:00 AM</option>
                <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                <option value="12:00 PM - 1:00 PM">12:00 PM - 1:00 PM</option>
                <option value="2:00 PM - 3:00 PM">2:00 PM - 3:00 PM</option>
                <option value="3:00 PM - 4:00 PM">3:00 PM - 4:00 PM</option>
                <option value="5:00 PM - 6:00 PM">5:00 PM - 6:00 PM</option>
              </select>
            </div>
          </div>

          {/* Purpose */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Purpose</label>
            <div className="relative">
              <FileText className="absolute left-4 top-4 w-5 h-5 text-[#9CA3AF]" />
              <input
                type="text"
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                placeholder="e.g., Team Meeting, Workshop"
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all"
                required
              />
            </div>
          </div>

          {/* Expected Capacity */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Expected Capacity</label>
            <div className="relative">
              <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
              <div className="flex items-center gap-4 pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, capacity: Math.max(1, formData.capacity - 1) })}
                  className="w-10 h-10 bg-[#F3F4F6] rounded-xl text-[#111827] font-semibold hover:bg-gray-200 active:scale-95 transition-all"
                >
                  -
                </button>
                <span className="flex-1 text-center font-semibold text-[#111827]">{formData.capacity}</span>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, capacity: Math.min(selectedResource?.capacity || 100, formData.capacity + 1) })}
                  className="w-10 h-10 bg-[#F3F4F6] rounded-xl text-[#111827] font-semibold hover:bg-gray-200 active:scale-95 transition-all"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="text-sm font-medium text-[#374151] mb-2 block">Additional Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any special requirements or notes..."
              rows={4}
              className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Agree to Rules */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="agreeToRules"
              checked={formData.agreeToRules}
              onChange={(e) => setFormData({ ...formData, agreeToRules: e.target.checked })}
              className="mt-1 w-5 h-5 accent-[#0F766E] cursor-pointer"
              required
            />
            <label htmlFor="agreeToRules" className="text-sm text-[#6B7280] cursor-pointer">
              I agree to the booking rules and guidelines. I understand that misuse may result in booking
              restrictions.
            </label>
          </div>
        </div>
      </form>

      {/* Bottom Sticky Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button
          onClick={handleSubmit}
          disabled={!formData.agreeToRules}
          className={`w-full py-4 rounded-[14px] font-medium transition-all ${
            formData.agreeToRules
              ? 'bg-[#0F766E] text-white hover:bg-[#0d6860] active:scale-[0.98] shadow-md'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
