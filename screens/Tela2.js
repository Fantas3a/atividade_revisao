import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Tela2({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image 
          source={require('../../assets/casual_dog.png')} 
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.title}>Ótimo dia!</Text>
        <Text style={styles.subtitle}>Como deseja acessar?</Text>

        <TouchableOpacity 
          style={styles.greenButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Tela3')}
        >
          <View style={styles.iconContainer}>
            <Image 
              source={require('../../assets/Google.png')} 
              style={styles.googleIcon} 
              resizeMode="contain"
            />
          </View>
          <Text style={styles.greenButtonText}>Continuar com o Google</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.outlineButton}
          activeOpacity={0.8}
        >
          <Text>Outras opções</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  image: {
    width: 260,
    height: 220,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#626262',
    marginBottom: 32,
  },
  greenButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#10C863',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  iconContainer: {
    backgroundColor: '#FFFFFF',
    width: 38,
    height: 38,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  greenButtonText: {
    flex: 1,
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    marginRight: 38,
  },
  outlineButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#10C863',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineButtonText: {
    color: '#10C863',
    fontWeight: 'bold',
    fontSize: 14,
  },
});