import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Button,
  Text,
} from 'react-native';
import { SONGS } from '../data/mockData';
import SongItem from '../components/SongItem';

const PlaylistScreen = () => {
  const [playlist, setPlaylist] = useState(SONGS);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');

  const deleteSong = (id) => {
    setPlaylist(current => current.filter(song => song.id !== id));
  };

  const addSong = () => {
    if (!title.trim() || !artist.trim()) return;

    const newSong = {
      id: Date.now().toString(),
      title,
      artist,
      cover: 'https://placekitten.com/120/120',
    };

    setPlaylist(current => [newSong, ...current]);
    setTitle('');
    setArtist('');
  };

  const renderSong = ({ item }) => (
    <SongItem
      title={item.title}
      artist={item.artist}
      cover={item.cover}
      onDelete={() => deleteSong(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TextInput
          placeholder="Título"
          placeholderTextColor="#888"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        <TextInput
          placeholder="Artista"
          placeholderTextColor="#888"
          value={artist}
          onChangeText={setArtist}
          style={styles.input}
        />
        <Button title="Agregar canción" onPress={addSong} />
      </View>

      <FlatList
        data={playlist}
        renderItem={renderSong}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay música en el sistema</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E6E6FA',
  },
  header: {
    padding: 12,
  },
  input: {
    backgroundColor: '#FFFF',
    color: '#AEC6CF',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#E6E6FA',
  },
  empty: {
    color: '#0000',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default PlaylistScreen;