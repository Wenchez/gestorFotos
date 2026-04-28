import { Tabs } from 'expo-router';
import { Camera, List } from 'lucide-react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      
      {/* LISTA (pantalla principal) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Lista',
          tabBarIcon: ({ color, size }) => (
            <List color={color} size={size} />
          ),
        }}
      />

      {/* CAPTURAR */}
      <Tabs.Screen
        name="capturar"
        options={{
          title: 'Capturar',
          tabBarIcon: ({ color, size }) => (
            <Camera color={color} size={size} />
          ),
        }}
      />

    </Tabs>
  );
}