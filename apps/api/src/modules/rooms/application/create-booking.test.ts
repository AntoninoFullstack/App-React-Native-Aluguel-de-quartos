import { describe, expect, it } from 'vitest';
import { CreateBooking, BookingConflictError } from './create-booking.js';
import { InMemoryBookingRepository, InMemoryRoomRepository } from '../infrastructure/in-memory-repositories.js';

describe('CreateBooking', () => {
  it('cria uma reserva para um quarto disponível', async () => {
    const useCase = new CreateBooking(new InMemoryRoomRepository(), new InMemoryBookingRepository());
    await expect(useCase.execute({ roomId: 'room-1', tenantId: 'tenant-1', checkIn: '2026-09-01', checkOut: '2026-10-01' })).resolves.toMatchObject({ roomId: 'room-1' });
  });
  it('rejeita períodos sobrepostos', async () => {
    const rooms = new InMemoryRoomRepository(); const bookings = new InMemoryBookingRepository(); const useCase = new CreateBooking(rooms, bookings);
    await useCase.execute({ roomId: 'room-1', tenantId: 'tenant-1', checkIn: '2026-09-01', checkOut: '2026-10-01' });
    await expect(useCase.execute({ roomId: 'room-1', tenantId: 'tenant-2', checkIn: '2026-09-15', checkOut: '2026-11-01' })).rejects.toBeInstanceOf(BookingConflictError);
  });
});
