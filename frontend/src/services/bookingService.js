import api from './api';

export const getAllBookings = () => api.get('/bookings');
export const getBookingsByEmail = (email) => api.get(`/bookings/user/${email}`);
export const getBookingById = (id) => api.get(`/bookings/${id}`);
export const createBooking = (bookingData) => api.post('/bookings', bookingData);
export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`);