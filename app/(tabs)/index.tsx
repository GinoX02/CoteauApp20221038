import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Couteau App</Text>
      <Text style={styles.subtitle}>Tu Caja de Herramientas Digital</Text>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3503/3503178.png' }}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
  },
});