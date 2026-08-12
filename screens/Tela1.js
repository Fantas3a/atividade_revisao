import React from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function Tela1({ navigation }) {
  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.9}
      onPress={() => navigation.navigate('Tela2')}
    >
      <Image 
        source={require('../../assets/logotipo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10C863',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 220,
    height: 90,
  },
});