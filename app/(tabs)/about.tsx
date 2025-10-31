import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AboutScreen() {
  const email = 'ginovalenz@gmailcom';
  const phone = '+18496504799'; // Formato internacional para 'tel:'

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/my-photo.jpg')} 
        style={styles.photo}
      />
      <Text style={styles.name}>Arwvin Gino Valenzuela Dominguez</Text>
      <Text style={styles.matricula}>2022-1038</Text>
      
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Contactos</Text>
        
        <TouchableOpacity onPress={() => Linking.openURL(`mailto:${email}`)}>
          <Text style={styles.infoText}> {email}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Linking.openURL(`tel:${phone}`)}>
          <Text style={styles.infoText}> +1-849-650-7499 </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#fff',
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#f4511e',
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  matricula: {
    fontSize: 18,
    color: '#555',
    marginBottom: 30,
  },
  infoBox: {
    width: '100%',
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 10,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#007bff', // Color de link
    marginBottom: 10,
  },
});