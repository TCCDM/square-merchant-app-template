import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MENU_ITEMS = [
  { id: '1', name: 'Strawberry Dream', description: 'Fresh strawberries & cream', price: 5.50, emoji: '🍓' },
  { id: '2', name: 'Midnight Chocolate', description: 'Dark chocolate fudge swirl', price: 5.75, emoji: '🍫' },
  { id: '3', name: 'Honeycomb Crunch', description: 'Honey ice cream, toffee bits', price: 6.00, emoji: '🍯' },
  { id: '4', name: 'Lemon Sorbet', description: 'Zesty & refreshing, dairy-free', price: 5.00, emoji: '🍋' },
  { id: '5', name: 'Birthday Cake', description: 'Vanilla, sprinkles, frosting ribbons', price: 5.50, emoji: '🎂' },
  { id: '6', name: 'Mint Chip Classic', description: 'Cool mint & chocolate chips', price: 5.25, emoji: '🌿' },
];

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.logo}>Gigi's 🍦</Text>
          <Text style={styles.tagline}>Order ahead, skip the line</Text>
        </View>

        <Text style={styles.sectionTitle}>Today's Flavors</Text>

        {MENU_ITEMS.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8}>
            <Text style={styles.cardEmoji}>{item.emoji}</Text>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.description}</Text>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardPrice}>${item.price.toFixed(2)}</Text>
              <TouchableOpacity style={styles.addBtn}>
                <Text style={styles.addBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  scroll: { paddingBottom: 32 },
  header: {
    backgroundColor: '#FFF0F5',
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: { fontSize: 32, fontWeight: '800', color: '#E8476A' },
  tagline: { fontSize: 14, color: '#888', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333', paddingHorizontal: 16, marginBottom: 8 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardEmoji: { fontSize: 36, marginRight: 12 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#222' },
  cardDesc: { fontSize: 13, color: '#777', marginTop: 2 },
  cardRight: { alignItems: 'center', gap: 8 },
  cardPrice: { fontSize: 15, fontWeight: '700', color: '#E8476A' },
  addBtn: {
    backgroundColor: '#E8476A',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#FFF', fontSize: 20, lineHeight: 24, fontWeight: '700' },
});
