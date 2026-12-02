import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { getUsers } from '../api/usersApi';
import ContactRow from '../components/ContactRow';

export default function ContactListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadContacts() {
      try {
        const contacts = await getUsers();
        if (active) setUsers(contacts);
      } catch (err) {
        if (active) setError(err.message || 'Could not load contacts.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadContacts();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading contacts…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={users}
      keyExtractor={(user) => String(user.id)}
      renderItem={({ item }) => (
        <ContactRow
          user={item}
          onPress={() => navigation.navigate('Details', { userId: item.id })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});