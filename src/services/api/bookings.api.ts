import { apiClient } from './client';

export interface BookingInquiryPayload {
  villaId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
}

export interface BookingQuote {
  nights: number;
  nightlyRateGbp: number;
  accommodationTotalGbp: number;
  cleaningFeeGbp: number;
  conciergeFeeGbp: number;
  totalGbp: number;
}

export const bookingsApi = {
  createInquiry: async (payload: BookingInquiryPayload): Promise<{ reference: string }> => {
    const response = await apiClient.post<{ reference: string }>('/bookings/inquiries', payload);
    return response.data;
  },
};
