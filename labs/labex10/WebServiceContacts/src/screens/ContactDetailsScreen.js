import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getUser } from '../api/usersApi';
import DetailRow from '../components/DetailRow';

export default function ContactDetailsScreen({ route }) {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setUser(null);
    setError('');

    async function loadContact() {
      try {
        const contact = await getUser(userId);
        if (active) setUser(contact);
      } catch (err) {
        if (active) setError(err.message || 'Could not load this contact.');
      }
    }

    loadContact();
    return () => {
      active = false;
    };
  }, [userId]);

  async function openDialer(phone) {
    try {
      await Linking.openURL(`tel:${phone}`);
    } catch {
      Alert.alert('Phone unavailable', 'This device could not open the dialer.');
    }
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading contact…</Text>
      </View>
    );
  }

  const { address, company } = user;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.name}>{user.name}</Text>
      <DetailRow label="ID" value={user.id} />
      <DetailRow label="Username" value={user.username} />
      <DetailRow label="Email" value={user.email} />
      <Text style={styles.label}>Phone</Text>
      <Text
        accessibilityRole="link"
        style={styles.phone}
        onPress={() => openDialer(user.phone)}
      >
        {user.phone}
      </Text>
      <DetailRow label="Website" value={user.website} />

      <Text style={styles.section}>Address</Text>
      <DetailRow label="Street" value={address.street} />
      <DetailRow label="Suite" value={address.suite} />
      <DetailRow label="City" value={address.city} />
      <DetailRow label="Zip code" value={address.zipcode} />
      <DetailRow label="Latitude" value={address.geo.lat} />
      <DetailRow label="Longitude" value={address.geo.lng} />

      <Text style={styles.section}>Company</Text>
      <DetailRow label="Company name" value={company.name} />
      <DetailRow label="Catchphrase" value={company.catchPhrase} />
      <DetailRow label="Business description" value={company.bs} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  content: { padding: 20 },
  name: { fontSize: 26, fontWeight: '700', marginBottom: 16 },
  section: { fontSize: 20, fontWeight: '700', marginVertical: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#555555' },
  phone: {
    fontSize: 16,
    color: '#0066cc',
    textDecorationLine: 'underline',
    marginTop: 2,
    marginBottom: 12,
  },
});