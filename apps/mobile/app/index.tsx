import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
type Room = { id: string; title: string; neighborhood: string; monthlyPrice: number; description: string };
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3333';
export default function Home() {
  const [rooms, setRooms] = useState<Room[]>([]);
  useEffect(() => { fetch(`${API_URL}/v1/rooms`).then(r => r.json()).then(setRooms).catch(() => setRooms([])); }, []);
  return <View style={styles.page}><Text style={styles.heading}>Quartos em Madrid</Text><FlatList data={rooms} keyExtractor={room => room.id} ListEmptyComponent={<Text>Não foi possível carregar quartos.</Text>} renderItem={({ item }) => <Link href={{ pathname: '/room/[id]', params: { id: item.id } }} asChild><Pressable style={styles.card}><Text style={styles.title}>{item.title}</Text><Text>{item.neighborhood} · {item.monthlyPrice} €/mês</Text><Text>{item.description}</Text></Pressable></Link>} /></View>;
}
const styles = StyleSheet.create({ page: { flex: 1, padding: 20, backgroundColor: '#F7F4EF' }, heading: { fontSize: 28, fontWeight: '700', marginBottom: 16 }, card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, gap: 6, marginBottom: 12 }, title: { fontSize: 18, fontWeight: '600' } });
