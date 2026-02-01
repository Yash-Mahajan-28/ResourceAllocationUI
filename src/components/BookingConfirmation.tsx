import React, { useContext, useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { AppContext } from '../App';

export function BookingConfirmation() {
  const { navigateTo, selectedResource } = useContext(AppContext);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowAnimation(true), 100);
  }, []);

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Check Animation */}
        <div
          className={`mb-6 transition-all duration-500 ${
            showAnimation ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <div className="w-24 h-24 bg-[#D1FAE5] rounded-full flex items-center justify-center animate-bounce-once">
            <CheckCircle className="w-16 h-16 text-[#059669]" fill="#D1FAE5" strokeWidth={2} />
          </div>
        </div>

        {/* Text */}
        <h1 className="text-2xl font-semibold text-[#111827] mb-2 text-center">Request Submitted!</h1>
        <p className="text-[#6B7280] text-center mb-4">
          Your booking request for <span className="font-semibold text-[#111827]">{selectedResource?.name}</span> has
          been submitted successfully.
        </p>

        {/* Status Tag */}
        <div className="px-6 py-3 bg-[#FEF3C7] rounded-full">
          <span className="text-[#92400E] font-medium text-sm">⏱️ Pending Approval</span>
        </div>

        {/* Info Card */}
        <div className="w-full bg-white rounded-2xl p-5 shadow-sm mt-8">
          <p className="text-sm text-[#6B7280] text-center leading-relaxed">
            You'll receive a notification once your booking is approved by the admin. This usually takes 1-2 hours.
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="px-4 pb-8 space-y-3">
        <button
          onClick={() => navigateTo('booking-history')}
          className="w-full py-4 bg-[#0F766E] text-white rounded-[14px] font-medium hover:bg-[#0d6860] active:scale-[0.98] transition-all shadow-md"
        >
          View My Bookings
        </button>
        <button
          onClick={() => navigateTo('home')}
          className="w-full py-4 bg-white text-[#0F766E] border-2 border-[#0F766E] rounded-[14px] font-medium hover:bg-[#F0FDFA] active:scale-[0.98] transition-all"
        >
          Back to Home
        </button>
      </div>

      <style>{`
        @keyframes bounce-once {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-once {
          animation: bounce-once 0.6s ease-in-out;
        }
      `}</style>
    </div>
  );
}
