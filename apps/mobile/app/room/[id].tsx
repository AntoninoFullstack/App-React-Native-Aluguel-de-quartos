import { useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
export default function RoomDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <View style={styles.page}><Text style={styles.title}>Quarto selecionado</Text><Text>Referência: {id}</Text><Text style={styles.copy}>Escolha as datas no próximo passo para confirmar a disponibilidade.</Text><Pressable style={styles.button} onPress={() => Alert.alert('Em breve', 'O fluxo de datas e confirmação será ligado ao endpoint de reservas.')}><Text style={styles.buttonText}>Reservar quarto</Text></Pressable></View>;
}
const styles = StyleSheet.create({ page: { flex: 1, padding: 20, gap: 16 }, title: { fontSize: 26, fontWeight: '700' }, copy: { fontSize: 16 }, button: { backgroundColor: '#143D59', borderRadius: 10, padding: 14 }, buttonText: { color: '#fff', fontWeight: '700', textAlign: 'center' } });
