import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

export default function PostListScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch posts');
        return res.json();
      })
      .then(data => setPosts(data))
      .catch(err => {
        console.log(err);
        setError('Something went wrong while fetching posts.');
        setTimeout(() => setError(null), 10000); // auto-hide after 10 sec
      })
      .finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.postContainer}
      onPress={() => navigation.navigate('PostDetails', { post: item })}
    >
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text numberOfLines={2}>{item.body}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Reusable Header */}
      <Header title="Posts" />

      {/* Error Banner */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Loader */}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#4facfe" />
          <Text style={styles.loadingText}>Loading posts...</Text>
        </View>
      ) : (
        <>
          {/* List */}
          <FlatList
            data={posts}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
            showsVerticalScrollIndicator={false}
          />

          {/* Full-width Footer */}
          {posts.length > 0 && <Footer message="End of List" />}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 20,
  },
  loadingText: { marginTop: 12, fontSize: 16, color: '#4facfe', fontWeight: '600' },

  errorBanner: {
    backgroundColor: '#ff6b6b',
    padding: 12,
    margin: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  errorText: { color: '#fff', fontWeight: '700' },

  postContainer: {
    backgroundColor: '#fff',
    marginVertical: 6,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  postTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
});
