import Fastify from 'fastify';
import { CreateBooking, BookingConflictError, RoomNotFoundError } from './modules/rooms/application/create-booking.js';
import { InMemoryBookingRepository, InMemoryRoomRepository } from './modules/rooms/infrastructure/in-memory-repositories.js';

export function buildApp() {
  const app = Fastify({ logger: true });
  const rooms = new InMemoryRoomRepository();
  const bookings = new InMemoryBookingRepository();
  const createBooking = new CreateBooking(rooms, bookings);
  app.get('/health', async () => ({ status: 'ok' }));
  app.get('/v1/rooms', async request => rooms.search(request.query as { neighborhood?: string; maxPrice?: number; guests?: number }));
  app.get('/v1/rooms/:id', async (request, reply) => {
    const room = await rooms.findById((request.params as { id: string }).id);
    if (!room) return reply.code(404).send({ message: 'Quarto não encontrado' });
    return room;
  });
  app.post('/v1/bookings', async (request, reply) => {
    try { return reply.code(201).send(await createBooking.execute(request.body as { roomId: string; tenantId: string; checkIn: string; checkOut: string })); }
    catch (error) {
      if (error instanceof RoomNotFoundError) return reply.code(404).send({ message: error.message || 'Quarto não encontrado' });
      if (error instanceof BookingConflictError) return reply.code(409).send({ message: error.message });
      return reply.code(400).send({ message: error instanceof Error ? error.message : 'Pedido inválido' });
    }
  });
  return app;
}
