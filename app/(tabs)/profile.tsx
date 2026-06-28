import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function ProfileScreen() {
  const [pushEnabled, setPushEnabled] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>👤</Text>
        <Text style={styles.name}>Guest</Text>
        <TouchableOpacity style={styles.signInBtn}>
          <Text style={styles.signInBtnText}>Sign In / Create Account</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Push Notifications</Text>
          <Switch
            value={pushEnabled}
            onValueChange={setPushEnabled}
            trackColor={{ true: '#E8476A', false: '#DDD' }}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Order Updates</Text>
          <Switch
            value={orderUpdates}
            onValueChange={setOrderUpdates}
            trackColor={{ true: '#E8476A', false: '#DDD' }}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowLabel}>Privacy Policy</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowLabel}>Terms of Service</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.row}>
          <Text style={styles.rowLabel}>Contact Us</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>Gigi's Ice Cream v1.0.0</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  avatar: {
    backgroundColor: '#FFF0F5',
    padding: 32,
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  avatarEmoji: { fontSize: 56 },
  name: { fontSize: 20, fontWeight: '700', color: '#333' },
  signInBtn: {
    backgroundColor: '#E8476A',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 4,
  },
  signInBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  section: {
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  rowLabel: { fontSize: 15, color: '#333' },
  chevron: { fontSize: 20, color: '#CCC' },
  version: { textAlign: 'center', color: '#CCC', fontSize: 12, marginTop: 8 },
});
