import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [userType, setUserType] = useState('student'); // 'student' or 'consultant'
  const [searchPreferences, setSearchPreferences] = useState(null);
  const [savedConsultants, setSavedConsultants] = useState([2, 5, 9]);
  const [bookings, setBookings] = useState([
    {
      id: 1,
      consultantId: 1,
      consultantName: "Dr. Priya Sharma",
      consultantInitials: "PS",
      consultantColor: "#6366f1",
      date: "2026-07-05",
      time: "10:00",
      type: "video",
      status: "upcoming",
      fee: 1499
    },
    {
      id: 2,
      consultantId: 9,
      consultantName: "Karthik Nair",
      consultantInitials: "KN",
      consultantColor: "#f97316",
      date: "2026-07-08",
      time: "15:30",
      type: "audio",
      status: "upcoming",
      fee: 2999
    },
    {
      id: 3,
      consultantId: 6,
      consultantName: "Dr. Amit Verma",
      consultantInitials: "AV",
      consultantColor: "#8b5cf6",
      date: "2026-06-20",
      time: "11:00",
      type: "video",
      status: "completed",
      fee: 799,
      rating: 5
    },
    {
      id: 4,
      consultantId: 3,
      consultantName: "Aisha Patel",
      consultantInitials: "AP",
      consultantColor: "#f59e0b",
      date: "2026-06-15",
      time: "14:00",
      type: "video",
      status: "completed",
      fee: 2499,
      rating: 5
    }
  ]);
  const [registeredWebinars, setRegisteredWebinars] = useState([1, 3]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Your session with Dr. Priya Sharma is in 5 days", type: "reminder", read: false },
    { id: 2, text: "New webinar added: Study Abroad 101", type: "info", read: false },
    { id: 3, text: "Karthik Nair accepted your booking request", type: "success", read: true }
  ]);

  const toggleSaveConsultant = (id) => {
    setSavedConsultants(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  const addBooking = (booking) => {
    setBookings(prev => [...prev, { ...booking, id: Date.now() }]);
  };

  const toggleWebinarRegistration = (id) => {
    setRegisteredWebinars(prev =>
      prev.includes(id) ? prev.filter(wid => wid !== id) : [...prev, id]
    );
  };

  return (
    <AppContext.Provider value={{
      userType,
      setUserType,
      searchPreferences,
      setSearchPreferences,
      savedConsultants,
      toggleSaveConsultant,
      bookings,
      addBooking,
      registeredWebinars,
      toggleWebinarRegistration,
      notifications,
      setNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
