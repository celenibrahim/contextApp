import { StyleSheet, Text, View, Button } from 'react-native';
import React from 'react';
import { useUser } from '../../context/UserContext';

const SecondScreen = ({ navigation }: any) => {
  const { userInfo } = useUser();
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Şu an global state içerisindeyiz</Text>
      <View style={styles.card}>
        <Text style={styles.nameText}>{userInfo.name}</Text>
        <Text style={styles.jobText}>{userInfo.job}</Text>
      </View>
      <View style={{ marginTop: 20 }}>
        <Button title="Geri Dön" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};

export default SecondScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  card: {
    width: '80%',
    backgroundColor: '#4a90e2',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  nameText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  jobText: {
    fontSize: 18,
    color: '#e1f5fe',
    fontStyle: 'italic',
  },
});
