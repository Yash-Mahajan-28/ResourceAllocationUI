import React, { useState, useContext } from 'react';
import { Calendar, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import { AppContext } from '../App';

const onboardingData = [
  {
    icon: Calendar,
    title: 'Centralized Booking',
    description: 'Book all campus resources from one place. No more running around or confusion.',
  },
  {
    icon: Clock,
    title: 'Real-Time Availability',
    description: 'See live availability of all resources. Book instantly without waiting.',
  },
  {
    icon: CheckCircle,
    title: 'Zero Clashes',
    description: 'Smart conflict detection ensures your bookings never overlap or clash.',
  },
];

export function OnboardingScreens() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { navigateTo } = useContext(AppContext);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigateTo('role-selection');
    }
  };

  const handleSkip = () => {
    navigateTo('role-selection');
  };

  const current = onboardingData[currentIndex];
  const IconComponent = current.icon;

  return (
    <div className="h-full w-full bg-[#F9FAFB] flex flex-col pt-11">
      {/* Illustration Area */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="flex flex-col items-center gap-8 max-w-sm">
          <div className="w-40 h-40 bg-gradient-to-br from-[#0F766E] to-[#2DD4BF] rounded-full flex items-center justify-center shadow-lg">
            <IconComponent className="w-20 h-20 text-white" strokeWidth={1.5} />
          </div>
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-semibold text-[#111827]">{current.title}</h2>
            <p className="text-[#6B7280] leading-relaxed">{current.description}</p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-8 space-y-6">
        {/* Pagination Dots */}
        <div className="flex justify-center gap-2">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'w-8 bg-[#0F766E]' 
                  : 'w-2 bg-[#D1D5DB]'
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-[#6B7280] px-6 py-3 rounded-xl hover:bg-gray-100 active:bg-gray-200 transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleNext}
            className="bg-[#0F766E] text-white px-8 py-3 rounded-[14px] flex items-center gap-2 hover:bg-[#0d6860] active:scale-95 transition-all shadow-md"
          >
            {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
