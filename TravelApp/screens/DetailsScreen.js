import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  // Destructure the params from the route
  const { place, rating } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to {place}</Text>
      <Text style={styles.text}>Rating: {rating} Stars</Text>
      
      {/* Conditional rendering based on rating */}
      {rating === 5 ? (
        <Text style={styles.highlight}>⭐⭐⭐⭐⭐ Must Visit! ⭐⭐⭐⭐⭐</Text>
      ) : (
        <Text style={styles.normal}>A great place to visit.</Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  text: { fontSize: 18, marginBottom: 10 },
  highlight: { color: 'green', fontSize: 16, fontWeight: 'bold', marginBottom: 20 },
  normal: { color: 'gray', fontSize: 16, marginBottom: 20 }
});