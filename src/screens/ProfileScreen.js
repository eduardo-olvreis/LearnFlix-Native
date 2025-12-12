import React, { useContext } from 'react';
import { Vibration, Platform, StyleSheet } from 'react-native'; 
import { Center, Heading, Text, Button, VStack, Avatar, Box } from 'native-base';
import { AuthContext } from '../contexts/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useContext(AuthContext);

  function handleLogout() {
    Vibration.vibrate(200); 
    signOut();
  }

  const isAndroid = Platform.OS === 'android';
  const btnColor = isAndroid ? 'red.500' : 'blue.500';
  const pressedColor = isAndroid ? 'red.700' : 'blue.700';

  return (
    <Center style={styles.container}>
      <VStack space={4} style={styles.content}>
        
        <Avatar bg="indigo.500" size="xl">
          {user?.name?.charAt(0) || 'U'}
        </Avatar>
        
        <Heading>{user?.name}</Heading>
        <Text style={styles.emailText}>{user?.email}</Text>
        
        <Box style={styles.buttonContainer}>
            <Button 
            bg={btnColor}
            _pressed={{ bg: pressedColor }}
            onPress={handleLogout}
            shadow={2}
            >
            Sair do App
            </Button>
        </Box>
      </VStack>
    </Center>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  emailText: {
    color: '#6b7280',
  },
  buttonContainer: {
    paddingHorizontal: 40,
    width: '100%',
    marginTop: 40,
  }
});