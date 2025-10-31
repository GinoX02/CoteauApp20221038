import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    Linking,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type University = {
  name: string;
  domains: string[];
  web_pages: string[];
};

export default function UniversityScreen() {
  const [country, setCountry] = useState('Dominican Republic');
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUniversities = async (searchCountry: string) => {
    if (!searchCountry.trim()) return;
    setLoading(true);
    setUniversities([]);
    try {
      const response = await fetch(`https://adamix.net/proxy.php?country=${searchCountry}`);
      const data = await response.json();
      setUniversities(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };
  
  // Carga inicial
  useEffect(() => {
    fetchUniversities('Dominican Republic');
  }, []);

  const openUrl = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("No se pudo abrir la URL: ", err));
  };

  const renderItem = ({ item }: { item: University }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemDomain}>{item.domains[0]}</Text>
      <TouchableOpacity onPress={() => openUrl(item.web_pages[0])} style={styles.linkButton}>
         <Text style={styles.linkText}>Visitar sitio web</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Introduce un país (en inglés):</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Canada"
        value={country}
        onChangeText={setCountry}
      />
      <Button title="Buscar Universidades" onPress={() => fetchUniversities(country)} disabled={loading} />

      {loading ? (
        <ActivityIndicator size="large" color="#f4511e" style={styles.loader} />
      ) : (
        <FlatList
          data={universities}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          style={styles.list}
        />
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
  list: { marginTop: 20 },
  itemContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  itemTitle: { fontSize: 16, fontWeight: 'bold' },
  itemDomain: { fontSize: 14, color: '#555', fontStyle: 'italic' },
  linkButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },
  linkText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});