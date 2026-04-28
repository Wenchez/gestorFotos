import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface Photo {
  id: string;
  image: string;
  timestamp: string;
}

export default function CapturarScreen() {
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCapture = async () => {
    // 👇 Simulación de foto (como si fuera cámara)
    const fakeImage = `https://picsum.photos/400/400?random=${Date.now()}`;

    const newPhoto: Photo = {
      id: Date.now().toString(),
      image: fakeImage,
      timestamp: new Date().toISOString(),
    };

    const stored = await AsyncStorage.getItem('photos');
    const photos = stored ? JSON.parse(stored) : [];

    await AsyncStorage.setItem(
      'photos',
      JSON.stringify([newPhoto, ...photos])
    );

    setLastPhoto(fakeImage);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <ThemedView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <ThemedText type="title">Capturar Producto</ThemedText>
        <ThemedText>
          Toma una foto para registrar
        </ThemedText>
      </View>

      {/* Botón */}
      <View style={styles.center}>
        <Pressable style={styles.button} onPress={handleCapture}>
          <ThemedText style={styles.buttonText}>
            📸 Tomar Foto
          </ThemedText>
        </Pressable>
      </View>

      {/* Preview */}
      {lastPhoto && (
        <View style={styles.preview}>
          <ThemedText style={{ marginBottom: 8 }}>
            Última foto:
          </ThemedText>

          <Image
            source={{ uri: lastPhoto }}
            style={styles.image}
          />
        </View>
      )}

      {/* Toast */}
      {showSuccess && (
        <View style={styles.toast}>
          <ThemedText style={{ color: '#fff' }}>
            ✔ Guardado
          </ThemedText>
        </View>
      )}

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    gap: 4,
    marginBottom: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 50,
    borderRadius: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  preview: {
    marginTop: 20,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  toast: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    backgroundColor: 'green',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
});