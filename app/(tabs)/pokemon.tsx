import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Image, StyleSheet, Text, TextInput, View } from 'react-native';

export default function PokemonScreen() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState<any>(null); // 'any' para simplificar
  const [loading, setLoading] = useState(false);
  const [sound, setSound] = useState<Audio.Sound | undefined>();

  const fetchPokemon = async () => {
    if (!pokemonName.trim()) return;
    setLoading(true);
    setPokemonData(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
      if (!response.ok) throw new Error('Pokémon no encontrado');
      const data = await response.json();
      setPokemonData(data);
    } catch (error) {
      console.error(error);
      setPokemonData({ error: 'Pokémon no encontrado' });
    }
    setLoading(false);
  };

  const playSound = async (uri: string) => {
    console.log('Cargando sonido...', uri);
    try {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const { sound } = await Audio.Sound.createAsync({ uri });
      setSound(sound);
      console.log('Reproduciendo sonido');
      await sound.playAsync();
    } catch (error) {
       console.error("No se pudo reproducir el sonido", error);
    }
  };

  // Limpiar el sonido
  useEffect(() => {
    return sound
      ? () => {
          console.log('Descargando sonido');
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduce el nombre del Pokémon:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. pikachu"
        value={pokemonName}
        onChangeText={setPokemonName}
        autoCapitalize="none"
      />
      <Button title="Buscar Pokémon" onPress={fetchPokemon} disabled={loading} />

      {loading && <ActivityIndicator size="large" color="#f4511e" style={styles.loader} />}

      {pokemonData && !pokemonData.error && (
        <View style={styles.resultBox}>
          <Text style={styles.name}>{pokemonData.name.toUpperCase()}</Text>
          <Image
            style={styles.image}
            source={{ uri: pokemonData.sprites.front_default }}
          />
          <Text>Experiencia Base: {pokemonData.base_experience}</Text>
          <Text style={styles.subTitle}>Habilidades:</Text>
          {pokemonData.abilities.map((item: any, index: number) => (
            <Text key={index}>- {item.ability.name}</Text>
          ))}
          
          {pokemonData.cries?.latest && (
             <Button title="Reproducir Sonido" onPress={() => playSound(pokemonData.cries.latest)} />
          )}
        </View>
      )}
      
      {pokemonData?.error && (
         <Text style={styles.errorText}>{pokemonData.error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 18, marginBottom: 10 },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  loader: { marginTop: 30 },
  resultBox: {
    marginTop: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  name: { fontSize: 24, fontWeight: 'bold', textTransform: 'capitalize' },
  image: { width: 150, height: 150 },
  subTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 15 },
  errorText: {
    marginTop: 20,
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  }
});