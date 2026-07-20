import { datesOverlap, type Booking } from '@alquila/domain';
import type { BookingRepository, RoomRepository } from '../domain/repositories.js';

export class BookingConflictError extends Error {}
export class RoomNotFoundError extends Error {}

export class CreateBooking {
  constructor(private readonly rooms: RoomRepository, private readonly bookings: BookingRepository) {}

  async execute(input: { roomId: string; tenantId: string; checkIn: string; checkOut: string }): Promise<Booking> {
    const checkIn = new Date(input.checkIn);
    const checkOut = new Date(input.checkOut);
    if (Number.isNaN(+checkIn) || Number.isNaN(+checkOut) || checkIn >= checkOut) throw new Error('Período de reserva inválido');
    if (!await this.rooms.findById(input.roomId)) throw new RoomNotFoundError();
    const booking: Booking = { id: crypto.randomUUID(), roomId: input.roomId, tenantId: input.tenantId, checkIn, checkOut };
    const existing = await this.bookings.findByRoomId(input.roomId);
    if (existing.some(item => datesOverlap(item, booking))) throw new BookingConflictError('Quarto indisponível para este período');
    await this.bookings.save(booking);
    return booking;
  }
}
