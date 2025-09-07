import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function CounterScreen({ navigation }) {
  const [count, setCount] = useState(0);

  const handleReset = () => setCount(0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header title="Counter" />

      {/* Top buttons row: Back (left) and Reset (right) */}
      <View style={styles.topButtonsRow}>
        {/* Back button */}
        <LinearGradient
          colors={['#ff758c', '#ff7eb3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topButton}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.topButtonInner}
          >
            <Text style={styles.topButtonText}>Back</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Reset button */}
        <LinearGradient
          colors={['#4facfe', '#00f2fe']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.topButton}
        >
          <TouchableOpacity
            onPress={handleReset}
            style={styles.topButtonInner}
          >
            <Text style={styles.topButtonText}>Reset</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Counter card */}
      <View style={styles.counterCard}>
        <Text style={styles.count}>{count}</Text>
        <View style={styles.buttonRow}>
          <LinearGradient
            colors={['#4facfe', '#00f2fe']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.counterButton}
          >
            <TouchableOpacity
              onPress={() => setCount(count + 1)}
              style={styles.counterButtonInner}
            >
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </LinearGradient>

          <LinearGradient
            colors={['#ff758c', '#ff7eb3']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.counterButton}
          >
            <TouchableOpacity
              onPress={() => setCount(count - 1)}
              style={styles.counterButtonInner}
            >
              <Text style={styles.buttonText}>–</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>

      {/* Footer */}
      <Footer message={"Let's keep counting!"} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },

  topButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },

  topButton: {
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  topButtonInner: {
    width: '100%',
    alignItems: 'center',
  },
  topButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  counterCard: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 40,
    marginBottom: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },

  count: {
    fontSize: 64,
    fontWeight: '900',
    color: '#333',
    marginBottom: 32,
  },

  buttonRow: {
    flexDirection: 'row',
    width: '60%',
    justifyContent: 'space-between',
  },

  counterButton: {
    borderRadius: 16,
    width: 80,
    height: 60,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 5,
  },
  counterButtonInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
});
