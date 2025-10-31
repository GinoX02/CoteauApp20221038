import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import React from 'react';

// Una función de ayuda para renderizar los iconos
function TabBarIcon(props: { name: React.ComponentProps<typeof FontAwesome>['name']; color: string }) {
  return <FontAwesome size={24} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#f4511e' }, // Estilo de la cabecera
        headerTintColor: '#fff', // Color del texto de la cabecera
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarActiveTintColor: '#f4511e', // Color de la pestaña activa
      }}>
      
      {/* Pestaña 1: Inicio */}
      <Tabs.Screen
        name="index" // Corresponde a app/(tabs)/index.tsx
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      
      {/* Pestaña 2: Género */}
      <Tabs.Screen
        name="gender" // Corresponde a app/(tabs)/gender.tsx
        options={{
          title: 'Género',
          tabBarIcon: ({ color }) => <TabBarIcon name="transgender" color={color} />,
        }}
      />
      
      {/* Pestaña 3: Edad */}
      <Tabs.Screen
        name="age" // Corresponde a app/(tabs)/age.tsx
        options={{
          title: 'Edad',
          tabBarIcon: ({ color }) => <TabBarIcon name="birthday-cake" color={color} />,
        }}
      />
      
      {/* Pestaña 4: Universidades */}
      <Tabs.Screen
        name="university" // Corresponde a app/(tabs)/university.tsx
        options={{
          title: 'Universidades',
          tabBarIcon: ({ color }) => <TabBarIcon name="university" color={color} />,
        }}
      />
      
      {/* Pestaña 5: Clima RD */}
      <Tabs.Screen
        name="weather" // Corresponde a app/(tabs)/weather.tsx
        options={{
          title: 'Clima RD',
          tabBarIcon: ({ color }) => <TabBarIcon name="cloud" color={color} />,
        }}
      />
      
      {/* Pestaña 6: Pokémon */}
      <Tabs.Screen
        name="pokemon" // Corresponde a app/(tabs)/pokemon.tsx
        options={{
          title: 'Pokémon',
          tabBarIcon: ({ color }) => <TabBarIcon name="bolt" color={color} />,
        }}
      />
      
      {/* Pestaña 7: Noticias */}
      <Tabs.Screen
        name="news" // Corresponde a app/(tabs)/news.tsx
        options={{
          title: 'Noticias',
          tabBarIcon: ({ color }) => <TabBarIcon name="newspaper-o" color={color} />,
        }}
      />
      
      {/* Pestaña 8: Acerca de */}
      <Tabs.Screen
        name="about" // Corresponde a app/(tabs)/about.tsx
        options={{
          title: 'Acerca de',
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
        }}
      />
      
    </Tabs>
  );
}