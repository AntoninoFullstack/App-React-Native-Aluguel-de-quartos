import type { Booking, Room, RoomId } from '@alquila/domain';

export type RoomSearch = { neighborhood?: string; maxPrice?: number; guests?: number };

export interface RoomRepository {
  search(filters: RoomSearch): Promise<Room[]>;
  findById(id: RoomId): Promise<Room | null>;
}

export interface BookingRepository {
  findByRoomId(roomId: RoomId): Promise<Booking[]>;
  save(booking: Booking): Promise<void>;
}
