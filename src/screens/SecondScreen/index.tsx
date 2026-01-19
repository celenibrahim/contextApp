import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, { useContext } from 'react';
import { FavoritesContext } from '../../context/FavoritesContext';

const SecondScreen = () => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Henüz Favori Eklemediniz...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text style={styles.text}>{item.name}</Text>
            <TouchableOpacity onPress={() => toggleFavorite(item)}>
              <Text style={styles.icon}>💔</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default SecondScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 2,
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, fontWeight: 'bold', color: '#d32f2f' },
  emptyText: { fontSize: 18, color: 'gray' },
  icon: { fontSize: 22 },
});
