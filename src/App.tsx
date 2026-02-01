import React, { useState, useCallback } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreens } from './components/OnboardingScreens';
import { RoleSelection } from './components/RoleSelection';
import { LoginScreen } from './components/LoginScreen';
import { OrganisationSelection } from './components/OrganisationSelection';
import { UserHomeDashboard } from './components/UserHomeDashboard';
import { ResourceDetails } from './components/ResourceDetails';
import { BookingForm } from './components/BookingForm';
import { BookingConfirmation } from './components/BookingConfirmation';
import { Notifications } from './components/Notifications';
import { BookingHistory } from './components/BookingHistory';
import { Profile } from './components/Profile';
import { AdminDashboard } from './components/AdminDashboard';
import { AddResource } from './components/AddResource';
import { ManageResources } from './components/ManageResources';
import { BookingRequests } from './components/BookingRequests';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { ResourceBrowse } from './components/ResourceBrowse';

export type Screen = 
  | 'splash'
  | 'onboarding'
  | 'role-selection'
  | 'login'
  | 'organisation-selection'
  | 'home'
  | 'resource-browse'
  | 'resource-details'
  | 'booking-form'
  | 'booking-confirmation'
  | 'notifications'
  | 'booking-history'
  | 'profile'
  | 'admin-dashboard'
  | 'add-resource'
  | 'manage-resources'
  | 'booking-requests'
  | 'analytics'
  | 'settings';

export type UserRole = 'user' | 'admin' | null;

export interface AppContextType {
  currentScreen: Screen;
  navigateTo: (screen: Screen) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  selectedResource: any;
  setSelectedResource: (resource: any) => void;
}

export const AppContext = React.createContext<AppContextType>({
  currentScreen: 'splash',
  navigateTo: () => {},
  userRole: null,
  setUserRole: () => {},
  selectedResource: null,
  setSelectedResource: () => {},
});

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [selectedResource, setSelectedResource] = useState<any>(null);

  const navigateTo = useCallback((screen: Screen) => {
    setCurrentScreen(screen);
  }, []);

  const contextValue: AppContextType = {
    currentScreen,
    navigateTo,
    userRole,
    setUserRole,
    selectedResource,
    setSelectedResource,
  };

  // Auto-navigate from splash screen after 2.5 seconds
  React.useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        navigateTo('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen, navigateTo]);

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
        {/* Mobile Container */}
        <div className="w-full max-w-[420px] h-[932px] bg-white relative overflow-hidden shadow-2xl rounded-[32px]">
          {currentScreen === 'splash' && <SplashScreen />}
          {currentScreen === 'onboarding' && <OnboardingScreens />}
          {currentScreen === 'role-selection' && <RoleSelection />}
          {currentScreen === 'login' && <LoginScreen />}
          {currentScreen === 'organisation-selection' && <OrganisationSelection />}
          {currentScreen === 'home' && <UserHomeDashboard />}
          {currentScreen === 'resource-browse' && <ResourceBrowse />}
          {currentScreen === 'resource-details' && <ResourceDetails />}
          {currentScreen === 'booking-form' && <BookingForm />}
          {currentScreen === 'booking-confirmation' && <BookingConfirmation />}
          {currentScreen === 'notifications' && <Notifications />}
          {currentScreen === 'booking-history' && <BookingHistory />}
          {currentScreen === 'profile' && <Profile />}
          {currentScreen === 'admin-dashboard' && <AdminDashboard />}
          {currentScreen === 'add-resource' && <AddResource />}
          {currentScreen === 'manage-resources' && <ManageResources />}
          {currentScreen === 'booking-requests' && <BookingRequests />}
          {currentScreen === 'analytics' && <Analytics />}
          {currentScreen === 'settings' && <Settings />}
        </div>
      </div>
    </AppContext.Provider>
  );
}
