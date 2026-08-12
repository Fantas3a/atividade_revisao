import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function Tela3({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrarSenha, setLembrarSenha] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton} 
        activeOpacity={0.7}
        onPress={() => navigation.navigate('Tela2')}
      >
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Acesse</Text>
      <Text style={styles.subtitle}>Com E-mail e senha</Text>

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        placeholderTextColor="#999999"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        placeholderTextColor="#999999"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <View style={styles.optionsRow}>
        <TouchableOpacity 
          style={styles.checkboxContainer} 
          activeOpacity={0.7}
          onPress={() => setLembrarSenha(!lembrarSenha)}
        >
          <View style={[styles.checkbox, lembrarSenha && styles.checkboxChecked]}></View>
          <Text style={styles.rememberText}>Lembrar senha</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.forgotText}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.greenButton}
        activeOpacity={0.8}
      >
        <Text style={styles.greenButtonText}>Acessar</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.whiteButton}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Tela4')}
      >
        <Text style={styles.whiteButtonText}>Cadastrar</Text>
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.linha} />
        <Text style={styles.texlinha}>Ou continue com</Text>
        <View style={styles.linha} />
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
          <Image 
            source={require('../../assets/Google.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
          <Image 
            source={require('../../assets/Facebook.png')} 
            style={styles.socialIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
    paddingRight: 12,
  },
  backArrow: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10C863',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
    marginBottom: 6,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#EEF2F6',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#222222',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#10C863',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#10C863',
  },
  rememberText: {
    fontSize: 13,
    color: '#555555',
  },
  forgotText: {
    fontSize: 13,
    color: '#10C863',
    fontWeight: '600',
  },
  greenButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#10C863',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  greenButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  whiteButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#10C863',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  whiteButtonText: {
    color: '#10C863',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  linha: {
    flex: 1,
    height: 1,
    backgroundColor: '#CBD5E1',
  },
  texlinha: {
    marginHorizontal: 12,
    fontSize: 13,
    color: '#888888',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    width: 60,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
});