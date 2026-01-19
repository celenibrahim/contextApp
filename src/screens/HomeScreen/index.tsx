import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import React, { useContext } from 'react';
import { FavoritesContext } from '../../context/FavoritesContext';

const LANGUAGES = [
  { id: '1', name: 'JavaScript' },
  { id: '2', name: 'Java' },
  { id: '3', name: 'Python' },
  { id: '4', name: 'Dart' },
  { id: '5', name: 'Kotlin' },
];
const HomeScreen = () => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const FavCard = ({ item }: any) => {
    const isFavorite = favorites.some((fav: any) => fav.id === item.id);

    return (
      <View style={styles.card}>
        <Text style={styles.text}>{item.name}</Text>
        <TouchableOpacity onPress={() => toggleFavorite(item)}>
          <Text style={styles.icon}>{isFavorite ? '❤️' : '⁠♡'}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={LANGUAGES}
        keyExtractor={(item: any) => item.id}
        renderItem={FavCard}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 2,
  },
  text: { fontSize: 18, fontWeight: 'bold' },
  icon: { fontSize: 24 },
});
