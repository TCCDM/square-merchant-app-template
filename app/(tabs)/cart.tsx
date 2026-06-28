import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CartScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>Add some flavors from the menu!</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>$0.00</Text>
        </View>
        <TouchableOpacity style={[styles.checkoutBtn, styles.checkoutBtnDisabled]} disabled>
          <Text style={styles.checkoutBtnText}>Pay with Square</Text>
        </TouchableOpacity>
        <Text style={styles.poweredBy}>Powered by Square In-App Payments</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#333' },
  emptySubtitle: { fontSize: 14, color: '#888' },
  footer: {
    padding: 20,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 17, fontWeight: '600', color: '#333' },
  totalAmount: { fontSize: 17, fontWeight: '700', color: '#E8476A' },
  checkoutBtn: {
    backgroundColor: '#E8476A',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  checkoutBtnDisabled: { opacity: 0.4 },
  checkoutBtnText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
  poweredBy: { textAlign: 'center', fontSize: 11, color: '#BBB' },
});
