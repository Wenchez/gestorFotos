import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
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

const mockPhotos = [
  {
    id: '1',
    image: 'https://picsum.photos/300/300?random=1',
    timestamp: new Date().toISOString(),
  },
  {
    id: '2',
    image: 'https://picsum.photos/300/300?random=2',
    timestamp: new Date().toISOString(),
  },
  {
    id: '3',
    image: 'https://picsum.photos/300/300?random=3',
    timestamp: new Date().toISOString(),
  },
  {
    id: '4',
    image: 'https://picsum.photos/300/300?random=4',
    timestamp: new Date().toISOString(),
  },
];

export default function ListaScreen() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const loadPhotos = async () => {
    const stored = await AsyncStorage.getItem('photos');
    if (stored) {
      setPhotos(JSON.parse(stored));
    }
  };

  useEffect(() => {
    setPhotos(mockPhotos);

    const interval = setInterval(loadPhotos, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = async (id: string) => {
    const updated = photos.filter(p => p.id !== id);
    await AsyncStorage.setItem('photos', JSON.stringify(updated));
    setPhotos(updated);
    setSelectedPhoto(null);
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <ThemedView style={{ flex: 1 }}>

      {/* HEADER */}
      <View style={styles.header}>
        <ThemedText type="title">Fotos Guardadas</ThemedText>
        <ThemedText>
          {photos.length} {photos.length === 1 ? 'foto' : 'fotos'}
        </ThemedText>
      </View>

      {/* LISTA */}
      {photos.length === 0 ? (
        <View style={styles.empty}>
          <ThemedText>No hay fotos</ThemedText>
          <ThemedText type="defaultSemiBold">
            Captura tu primera foto
          </ThemedText>
        </View>
      ) : (
        <FlatList
          data={photos}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() => setSelectedPhoto(item)}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.image}
              />
              <View style={styles.cardFooter}>
                <ThemedText style={styles.date}>
                  {formatDate(item.timestamp)}
                </ThemedText>
              </View>
            </Pressable>
          )}
        />
      )}

      {/* MODAL */}
      <Modal visible={!!selectedPhoto} transparent>
        {selectedPhoto && (
          <View style={styles.modal}>
            
            {/* HEADER MODAL */}
            <View style={styles.modalHeader}>
              <Pressable onPress={() => setSelectedPhoto(null)}>
                <ThemedText>Cerrar</ThemedText>
              </Pressable>

              <Pressable
                onPress={() => handleDelete(selectedPhoto.id)}
              >
                <ThemedText style={{ color: 'red' }}>
                  Eliminar
                </ThemedText>
              </Pressable>
            </View>

            {/* IMAGEN */}
            <Image
              source={{ uri: selectedPhoto.image }}
              style={styles.modalImage}
              resizeMode="contain"
            />

            {/* FOOTER */}
            <ThemedText style={styles.modalDate}>
              {formatDate(selectedPhoto.timestamp)}
            </ThemedText>

          </View>
        )}
      </Modal>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    gap: 4,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  grid: {
    padding: 10,
  },
  card: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
  },
  cardFooter: {
    padding: 6,
  },
  date: {
    fontSize: 10,
  },
  modal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
  },
  modalHeader: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  modalImage: {
    width: '100%',
    height: '70%',
  },
  modalDate: {
    textAlign: 'center',
    marginTop: 10,
    color: '#fff',
  },
});