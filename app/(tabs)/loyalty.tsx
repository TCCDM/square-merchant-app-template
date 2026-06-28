import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TIERS = [
  { name: 'Scoop', points: 0, emoji: '🍦', perks: ['1 point per $1 spent', 'Birthday treat'] },
  { name: 'Double Scoop', points: 100, emoji: '🍧', perks: ['1.5x points', 'Free topping', 'Early flavor drops'] },
  { name: 'Sundae', points: 300, emoji: '🍨', perks: ['2x points', 'Free scoop monthly', 'Exclusive flavors'] },
];

export default function LoyaltyScreen() {
  const currentPoints = 0;
  const currentTier = TIERS[0];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.pointsCard}>
          <Text style={styles.pointsLabel}>Your Points</Text>
          <Text style={styles.pointsValue}>{currentPoints}</Text>
          <Text style={styles.tierBadge}>{currentTier.emoji} {currentTier.name} Member</Text>
          <Text style={styles.nextTierHint}>
            {TIERS[1].points - currentPoints} pts to {TIERS[1].name}
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(currentPoints / TIERS[1].points) * 100}%` }]} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Membership Tiers</Text>

        {TIERS.map((tier) => (
          <View
            key={tier.name}
            style={[styles.tierCard, tier.name === currentTier.name && styles.tierCardActive]}
          >
            <View style={styles.tierHeader}>
              <Text style={styles.tierEmoji}>{tier.emoji}</Text>
              <View>
                <Text style={styles.tierName}>{tier.name}</Text>
                <Text style={styles.tierThreshold}>{tier.points}+ points</Text>
              </View>
            </View>
            {tier.perks.map((perk) => (
              <Text key={perk} style={styles.perk}>✓ {perk}</Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  scroll: { padding: 16, gap: 16, paddingBottom: 32 },
  pointsCard: {
    backgroundColor: '#E8476A',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  pointsLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  pointsValue: { color: '#FFF', fontSize: 56, fontWeight: '800' },
  tierBadge: { color: '#FFD6E0', fontSize: 15, fontWeight: '600' },
  nextTierHint: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 8 },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFF',
    borderRadius: 3,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#333' },
  tierCard: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 16,
    gap: 6,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  tierCardActive: { borderColor: '#E8476A' },
  tierHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  tierEmoji: { fontSize: 28 },
  tierName: { fontSize: 16, fontWeight: '700', color: '#222' },
  tierThreshold: { fontSize: 12, color: '#888' },
  perk: { fontSize: 14, color: '#555' },
});
