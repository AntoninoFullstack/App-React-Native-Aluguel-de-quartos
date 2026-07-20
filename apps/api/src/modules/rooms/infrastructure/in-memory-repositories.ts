import type { Booking, Room } from '@alquila/domain';
import type { BookingRepository, RoomRepository, RoomSearch } from '../domain/repositories.js';

export class InMemoryRoomRepository implements RoomRepository {
  constructor(private readonly rooms: Room[] = [
    { id: 'room-1', title: 'Quarto luminoso em Malasaña', neighborhood: 'Malasaña', monthlyPrice: 850, capacity: 1, description: 'Apartamento partilhado, perto do Metro Tribunal.' },
    { id: 'room-2', title: 'Suite em Chamberí', neighborhood: 'Chamberí', monthlyPrice: 1100, capacity: 2, description: 'Suite mobilada com despesas incluídas.' }
  ]) {}
  async search(filters: RoomSearch): Promise<Room[]> {
    return this.rooms.filter(room =>
      (!filters.neighborhood || room.neighborhood.toLowerCase().includes(filters.neighborhood.toLowerCase())) &&
      (!filters.maxPrice || room.monthlyPrice <= filters.maxPrice) &&
      (!filters.guests || room.capacity >= filters.guests));
  }
  async findById(id: string): Promise<Room | null> { return this.rooms.find(room => room.id === id) ?? null; }
}

export class InMemoryBookingRepository implements BookingRepository {
  private readonly items: Booking[] = [];
  async findByRoomId(roomId: string): Promise<Booking[]> { return this.items.filter(item => item.roomId === roomId); }
  async save(booking: Booking): Promise<void> { this.items.push(booking); }
}
