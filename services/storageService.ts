
import { 
  Booking, SalonService, Review, CallRequest, ActivityLog, AppointmentStatus,
  HomeBooking, User, Stylist, TrackingInfo
} from '../types';

const BOOKINGS_KEY = 'glf_appointments_v4'; // New key for fresh schema
const SERVICES_KEY = 'glf_services';
const REVIEWS_KEY = 'glf_reviews';
const CALL_REQUESTS_KEY = 'glf_call_requests';
const ACTIVITY_LOG_KEY = 'glf_activity_log';
const DATA_VERSION = 'v7.0';

const safeParse = <T>(key: string, defaultValue: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error(`Error parsing ${key}:`, e);
    return defaultValue;
  }
};

export const storageService = {
  getBookings: (): Booking[] => safeParse(BOOKINGS_KEY, []),
  
  addBooking: (booking: Booking): void => {
    const bookings = storageService.getBookings();
    bookings.unshift(booking);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    storageService.addActivity(`New ${booking.type} booking from ${booking.clientName}`, 'new_request');
  },

  confirmBooking: (id: string): string => {
    const bookings = storageService.getBookings();
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return '';

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    bookings[idx].status = 'confirmed';
    bookings[idx].otp = otp;
    bookings[idx].updatedAt = new Date().toISOString();
    bookings[idx].statusHistory.push({
      status: 'confirmed',
      timestamp: new Date().toISOString(),
      note: `Confirmed by Janki. OTP: ${otp} generated.`
    });

    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    storageService.addActivity(`Booking #${id} confirmed. OTP issued.`, 'status_change');
    return otp;
  },

  verifyOtpAndComplete: (id: string, enteredOtp: string): boolean => {
    const bookings = storageService.getBookings();
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return false;

    if (bookings[idx].otp === enteredOtp) {
      bookings[idx].status = 'completed';
      bookings[idx].completedAt = new Date().toISOString();
      bookings[idx].updatedAt = new Date().toISOString();
      bookings[idx].statusHistory.push({
        status: 'completed',
        timestamp: new Date().toISOString(),
        note: `OTP Verified. Service Completed.`
      });

      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
      storageService.addActivity(`OTP Verified for #${id}. Service Done.`, 'otp_verify');
      return true;
    }
    return false;
  },

  updateBookingStatus: (id: string, status: AppointmentStatus): void => {
    const bookings = storageService.getBookings();
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return;

    bookings[idx].status = status;
    bookings[idx].updatedAt = new Date().toISOString();
    bookings[idx].statusHistory.push({
      status,
      timestamp: new Date().toISOString()
    });

    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  },

  deleteBooking: (id: string): void => {
    const bookings = storageService.getBookings().filter(b => b.id !== id);
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  },

  getCallRequests: (): CallRequest[] => safeParse(CALL_REQUESTS_KEY, []),
  addCallRequest: (req: CallRequest) => {
    const reqs = storageService.getCallRequests();
    reqs.push(req);
    localStorage.setItem(CALL_REQUESTS_KEY, JSON.stringify(reqs));
  },

  getActivityLogs: (): ActivityLog[] => safeParse(ACTIVITY_LOG_KEY, []),
  addActivity: (message: string, type: ActivityLog['type']) => {
    const logs = storageService.getActivityLogs();
    logs.unshift({
      id: 'log' + Date.now(),
      timestamp: new Date().toISOString(),
      message,
      type
    });
    localStorage.setItem(ACTIVITY_LOG_KEY, JSON.stringify(logs.slice(0, 50)));
  },

  getServices: (initialServices: SalonService[]): SalonService[] => safeParse(SERVICES_KEY, initialServices),
  getReviews: (): Review[] => safeParse(REVIEWS_KEY, []),
  addReview: (review: Review): void => {
    const reviews = storageService.getReviews();
    reviews.unshift(review);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  },

  getHomeBookings: (): HomeBooking[] => [], // Not used in this context
  addHomeBooking: (booking: HomeBooking): void => {},
  updateHomeBookingStatus: (id: string, status: HomeBooking['status']): void => {},
  getCurrentUser: (): User | null => null,
  setCurrentUser: (user: User): void => {},
  updateTracking: (tracking: TrackingInfo): void => {},
  getStylists: (): Stylist[] => []
};
