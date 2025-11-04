import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, Linking, Alert } from 'react-native';

export default function CardItem({ title, description, image, link }) {
  const handlePress = async () => {
    try {
      const supported = await Linking.canOpenURL(link);
      if (supported) {
        await Linking.openURL(link);
      } else {
        Alert.alert("Erreur", "Impossible d'ouvrir le lien.");
      }
    } catch (error) {
      Alert.alert("Erreur", "Une erreur est survenue.");
    }
  };

  return (
    <Pressable style={styles.card} onPress={handlePress}>
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
        <Text style={styles.link}>Voir plus →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#555', marginBottom: 8 },
  link: { color: '#E53935', fontWeight: '600', marginTop: 4 },
});