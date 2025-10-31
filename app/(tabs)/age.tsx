import React, { useState } from 'react';
import { ActivityIndicator, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

const IMAGES = {
  Joven: 'https://cdn-icons-png.flaticon.com/512/943/943579.png',
  Adulto: 'https://cdn-icons-png.flaticon.com/512/1000/1000997.png',
  Anciano: 'https://cdn-icons-png.flaticon.com/512/3081/3081491.png',
};

type AgeResult = {
  name: string;
  age: number;
};

export default function AgeScreen() {
  const [name, setName] = useState('');
  const [result, setResult] = useState<AgeResult | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAge = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch(`https://api.agify.io/?name=${name}`);
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const getAgeCategory = (age: number | null) => {
    if (age === null) return null;
    if (age >= 1 && age <= 17) return 'Joven';
    if (age >= 18 && age <= 55) return 'Adulto';
    if (age >= 56) return 'Anciano';
    return null;
  };

  const category = getAgeCategory(result?.age ?? null);
  const imageUrl = category ? IMAGES[category] : null;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduce un nombre:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Ana"
        value={name}
        onChangeText={setName}
      />
      <Button title="Determinar Edad" onPress={fetchAge} disabled={loading} />

      {loading && <ActivityIndicator size="large" color="#f4511e" style={styles.loader} />}

      {result && result.age !== null && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Edad predicha: {result.age}</Text>
          {category && imageUrl && (
            <>
              <Text style={styles.categoryText}>Clasificación: {category}</Text>
              <Image source={{ uri: imageUrl }} style={styles.image} />
            </>
          )}
        </View>
      )}
      {result && result.age === null && (
         <Text style={styles.errorText}>No se pudo determinar la edad.</Text>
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
    backgroundColor: '#f0f0f0',
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  categoryText: {
    fontSize: 18,
    fontStyle: 'italic',
    marginTop: 10,
  },
  image: {
    width: 150,
    height: 150,
    marginTop: 20,
    resizeMode: 'contain',
  },
  errorText: {
    marginTop: 20,
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  }
});