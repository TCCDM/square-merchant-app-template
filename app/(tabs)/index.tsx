import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Image, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMenu } from '@/hooks/useMenu';

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function MenuScreen() {
  const menu = useMenu();
  const isRefreshing = menu.status === 'loading';

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={menu.refresh}
            tintColor="#E8476A"
          />
        }
      >
        <View style={styles.header}>
          <Text style={styles.logo}>Gigi's 🍦</Text>
          <Text style={styles.tagline}>Order ahead, skip the line</Text>
        </View>

        <Text style={styles.sectionTitle}>Today's Flavors</Text>

        {menu.status === 'loading' && (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color="#E8476A" />
            <Text style={styles.loadingText}>Loading menu...</Text>
          </View>
        )}

        {menu.status === 'error' && (
          <View style={styles.centered}>
            <Text style={styles.errorEmoji}>⚠️</Text>
            <Text style={styles.errorTitle}>Couldn't load menu</Text>
            <Text style={styles.errorMsg}>{menu.message}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={menu.refresh}>
              <Text style={styles.retryBtnText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        )}

        {menu.status === 'success' && menu.items.length === 0 && (
          <View style={styles.centered}>
            <Text style={styles.errorEmoji}>🍦</Text>
            <Text style={styles.errorTitle}>No items found</Text>
            <Text style={styles.errorMsg}>Add items to your Square catalog to see them here.</Text>
          </View>
        )}

        {menu.status === 'success' && menu.items.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} activeOpacity={0.8}>
            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
            ) : (
              <View style={styles.cardImagePlaceholder}>
                <Text style={styles.cardImageEmoji}>🍦</Text>
              </View>
            )}
            <View style={styles.cardInfo}>
              <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
              {item.description ? (
                <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
              ) : null}
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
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
  sectionTitle: {
    fontSize: 18, fontWeight: '700', color: '#333',
    paddingHorizontal: 16, marginBottom: 8,
  },
  centered: {
    alignItems: 'center', paddingVertical: 48, paddingHorizontal: 32, gap: 8,
  },
  loadingText: { fontSize: 14, color: '#888', marginTop: 8 },
  errorEmoji: { fontSize: 48 },
  errorTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  errorMsg: { fontSize: 13, color: '#888', textAlign: 'center' },
  retryBtn: {
    backgroundColor: '#E8476A', borderRadius: 20,
    paddingHorizontal: 24, paddingVertical: 10, marginTop: 8,
  },
  retryBtnText: { color: '#FFF', fontWeight: '700' },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFF', marginHorizontal: 16,
    marginBottom: 10, borderRadius: 14, padding: 12,
    shadowColor: '#000', shadowOpacity: 0.06,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  cardImage: { width: 56, height: 56, borderRadius: 10, marginRight: 12 },
  cardImagePlaceholder: {
    width: 56, height: 56, borderRadius: 10, marginRight: 12,
    backgroundColor: '#FFF0F5', alignItems: 'center', justifyContent: 'center',
  },
  cardImageEmoji: { fontSize: 28 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#222' },
  cardDesc: { fontSize: 13, color: '#777', marginTop: 2 },
  cardRight: { alignItems: 'center', gap: 8, marginLeft: 8 },
  cardPrice: { fontSize: 15, fontWeight: '700', color: '#E8476A' },
  addBtn: {
    backgroundColor: '#E8476A', width: 30, height: 30,
    borderRadius: 15, alignItems: 'center', justifyContent: 'center',
  },
  addBtnText: { color: '#FFF', fontSize: 20, lineHeight: 24, fontWeight: '700' },
});
