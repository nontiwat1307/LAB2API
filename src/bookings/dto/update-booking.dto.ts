import { Booking } from '../bookings.data';

export class UpdateBookingDto {
  room?: Booking['room'];
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}
