import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import RenderHTML from 'react-native-render-html';

// ----- ESTAS SON LAS LÍNEAS QUE CAMBIAMOS -----
const API_URL = 'https://techcrunch.com/wp-json/wp/v2/posts?per_page=3&_embed';
const LOGO_URL = 'https://s.yimg.com/ny/api/res/1.2/.._8.O.c..~A/YXBwaWQ9aGlnaGxhbmRlcjtoPTM4O3c9MjEw/https://s.yimg.com/os/creatr-uploaded-images/2021-10/f33169c0-33ea-11ec-BFdd-33333345447b';
// ----------------------------------------------

type Post = {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
};

export default function NewsScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { width } = useWindowDimensions();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json(); // <-- Ahora esto debería funcionar
        setPosts(data);
      } catch (error) {
        console.error(error);
      }
      setLoading(false);
    };
    fetchNews();
  }, []);

  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) => console.error("No se pudo abrir la URL: ", err));
  };
  
  const decodeHtml = (html: string) => {
    return html.replace(/&#(\d+);/g, (match, dec) => {
      return String.fromCharCode(dec);
    }).replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/<[^>]*>?/gm, ''); // Limpia todo el HTML
  };

  const renderItem = ({ item }: { item: Post }) => (
    <View style={styles.postContainer}>
      <Text style={styles.postTitle}>{decodeHtml(item.title.rendered)}</Text>
      
      <RenderHTML
        contentWidth={width - 60} 
        source={{ html: item.excerpt.rendered }}
        tagsStyles={{ p: styles.excerpt }}
      />
      
      <TouchableOpacity onPress={() => openLink(item.link)} style={styles.linkButton}>
         <Text style={styles.linkText}>Leer noticia completa</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Image source={{ uri: LOGO_URL }} style={styles.logo} />
      {loading ? (
        <ActivityIndicator size="large" color="#f4511e" />
      ) : (
        <FlatList
          data={posts}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  logo: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 15,
  },
  postContainer: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  excerpt: {
    fontSize: 14,
    color: '#333',
    margin: 0, 
  },
  linkButton: {
    backgroundColor: '#00a562', // Color verde de TechCrunch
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