import { Booking } from '../bookings.data';

export class CreateBookingDto {
  room: Booking['room'];
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}
