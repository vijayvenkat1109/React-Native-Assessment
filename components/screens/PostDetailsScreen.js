import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function PostDetailsScreen({ route, navigation }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header title="Post Details" />

      {/* Small Back Button at Top-Left */}
      <View style={styles.backButtonContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable content */}
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.body}>{post.body}</Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <Footer message="End of Post" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  backButtonContainer: {
    width: '100%',
    paddingHorizontal: 16,
    marginTop: 10,
    alignItems: 'flex-start',
  },
  backButton: {
    backgroundColor: '#ff6b6b', // different background color
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  contentContainer: { padding: 16, paddingBottom: 80 }, // space for footer
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12, color: '#333' },
  body: { fontSize: 16, lineHeight: 24, color: '#555' },
});
