import api from './api';

export const getAllShows = () => api.get('/shows');
export const getShowById = (id) => api.get(`/shows/${id}`);
export const createShow = (show) => api.post('/shows', show);
export const deleteShow = (id) => api.delete(`/shows/${id}`);
export const getAvailableSeats = (showId) => api.get(`/shows/${showId}/seats`);