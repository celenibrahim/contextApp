import {
  Alert,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import { useUser } from '../../context/UserContext';

const HomeScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [job, setJob] = useState('');

  const { saveUser } = useUser();

  const handleSave = () => {
    if (name.length === 0 || job.length === 0) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }
    //1.veriyi ;Global state'e gönder (context)
    saveUser(name, job);
    //2. navigasyon yönlendirme
    setName('');
    setJob('');
    navigation.navigate('Second');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Kullanıcı Kaydı</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Adınız Soyadınız"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Mesleğiniz"
          value={job}
          onChangeText={setJob}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Bilgileri Kaydet ve İlere</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 30,
    color: 'black',
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 20,
  },
  inputContainer: {
    gap: 20,
    padding: 10,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#4a90e2',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
    width: '90%',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
