import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

// 🚨 AQUÍ ES DONDE SE HACE EL CAMBIO (Línea 8)
const API_KEY = '18c0d12b07d343e9961230207253010'; 
const CITY = 'Santo Domingo';

export default function WeatherScreen() {
  const [weather, setWeather] = useState<any>(null); // 'any' para simplificar
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${CITY}&lang=es`
        );
        const data = await response.json();
        if (data.error) {
          setError(data.error.message);
        } else {
          setWeather(data);
        }
      } catch (err) {
        setError('No se pudo conectar al servicio de clima.');
      }
      setLoading(false);
    };

    fetchWeather();
  }, []); // El array vacío asegura que se ejecute solo una vez al cargar

  if (loading) {
    return <ActivityIndicator size="large" color="#f4511e" style={styles.loader} />;
  }

  if (error) {
    return <View style={styles.container}><Text style={styles.errorText}>{error}</Text></View>;
  }

  if (!weather) {
    return <View style={styles.container}><Text>No hay datos de clima.</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.city}>{weather.location.name}, {weather.location.country}</Text>
      <Image
        style={styles.icon}
        source={{ uri: `https:${weather.current.condition.icon}` }}
      />
      <Text style={styles.temp}>{weather.current.temp_c}°C</Text>
      <Text style={styles.condition}>{weather.current.condition.text}</Text>
      <Text style={styles.info}>Humedad: {weather.current.humidity}%</Text>
      <Text style={styles.info}>Viento: {weather.current.wind_kph} kph</Text>
    </View>
  );
}

// (Los estilos son los mismos de antes, no es necesario copiarlos de nuevo si no los borraste)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0f7fa',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    padding: 20,
    textAlign: 'center',
  },
  city: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  icon: {
    width: 100,
    height: 100,
  },
  temp: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 10,
  },
  condition: {
    fontSize: 24,
    color: '#555',
    textTransform: 'capitalize',
  },
  info: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  }
});