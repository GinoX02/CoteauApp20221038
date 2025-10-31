import React, { useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';

type GenderResult = {
  name: string;
  gender: 'male' | 'female' | null;
  probability: number;
};

export default function GenderScreen() {
  const [name, setName] = useState('');
  const [result, setResult] = useState<GenderResult | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchGender = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch(`https://api.genderize.io/?name=${name}`);
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      setResult(null);
    }
    setLoading(false);
  };

  const getResultColor = () => {
    if (result?.gender === 'male') {
      return '#89cff0'; // Azul
    } else if (result?.gender === 'female') {
      return '#f8c8dc'; // Rosa
    }
    return '#ccc'; // Gris
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduce un nombre:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Luis"
        value={name}
        onChangeText={setName}
      />
      <Button title="Predecir Género" onPress={fetchGender} disabled={loading} />

      {loading && <ActivityIndicator size="large" color="#f4511e" style={styles.loader} />}

      {result && (
        <View style={[styles.resultBox, { backgroundColor: getResultColor() }]}>
          {result.gender ? (
            <>
              <Text style={styles.resultText}>Nombre: {result.name}</Text>
              <Text style={styles.resultText}>Género: {result.gender === 'male' ? 'Masculino' : 'Femenino'}</Text>
              <Text style={styles.resultText}>
                Probabilidad: {(result.probability * 100).toFixed(2)}%
              </Text>
            </>
          ) : (
            <Text style={styles.resultText}>No se pudo determinar el género.</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  loader: {
    marginTop: 30,
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});