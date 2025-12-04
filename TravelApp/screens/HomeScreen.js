import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Travel Guide</Text>
      
      {/* Button 1: Passing Paris data */}
      <View style={styles.buttonContainer}>
        <Button 
          title="Go to Paris" 
          onPress={() => navigation.navigate('Details', { place: 'Paris', rating: 5 })} 
        />
      </View>

      {/* Button 2: Passing London data */}
      <View style={styles.buttonContainer}>
        <Button 
          title="Go to London" 
          onPress={() => navigation.navigate('Details', { place: 'London', rating: 4 })} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' },
  buttonContainer: { marginBottom: 10, width: 200 }
});