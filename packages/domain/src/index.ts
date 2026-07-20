export type RoomId = string;

export type Room = {
  id: RoomId;
  title: string;
  neighborhood: string;
  monthlyPrice: number;
  capacity: number;
  description: string;
};

export type Booking = {
  id: string;
  roomId: RoomId;
  tenantId: string;
  checkIn: Date;
  checkOut: Date;
};

export function datesOverlap(a: Pick<Booking, 'checkIn' | 'checkOut'>, b: Pick<Booking, 'checkIn' | 'checkOut'>): boolean {
  return a.checkIn < b.checkOut && b.checkIn < a.checkOut;
}
