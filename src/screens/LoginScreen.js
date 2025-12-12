import React, { useState, useContext } from 'react';
import { Alert, TextInput, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { Center, Box, Heading, VStack, FormControl, Button } from 'native-base';
import { AuthContext } from '../contexts/AuthContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const { signIn } = useContext(AuthContext);

  const EMAIL_PERMITIDO = 'aluno@teste.com';

  function handleLogin() {
    if (!email || email.trim() === '') {
      Alert.alert("Campo Obrigatório", "Por favor, digite seu e-mail.");
      return;
    }

    if (email.trim().toLowerCase() !== EMAIL_PERMITIDO) {
      Alert.alert(
        "Acesso Negado", 
        "Este e-mail não possui cadastro ou permissão para acessar."
      );
      return;
    }

    signIn(email);
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Center w="100%" flex={1} bg="white">
          <Box safeArea p="2" py="8" w="90%" maxW="290">
            
            <Box alignItems="center">
                <Image 
                  source={require('../../assets/images/Learnflix-logo.png')} 
                  style={styles.logo}
                />
            </Box>

            <Heading size="lg" fontWeight="600" color="coolGray.800">
              Bem-vindo
            </Heading>
            <Heading mt="1" color="coolGray.600" fontWeight="medium" size="xs">
              Faça login para acessar suas aulas
            </Heading>

            <VStack space={3} mt="5">
              <FormControl>
                <FormControl.Label>E-mail</FormControl.Label>
                
                <TextInput 
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="aluno@teste.com"
                  autoCapitalize="none"
                  placeholderTextColor="#9ca3af"
                  keyboardType="email-address"
                />
              </FormControl>
              
              <Button mt="2" bg="#0993eb" onPress={handleLogin}>
                Entrar
              </Button>
            </VStack>
          </Box>
        </Center>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
  },
  logo: {
    width: 500,
    height: 200,
    resizeMode: 'contain',
  },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 4,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    fontSize: 16,
  }
});