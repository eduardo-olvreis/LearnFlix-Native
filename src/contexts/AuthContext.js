import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData() {
      const storedUser = await AsyncStorage.getItem('@SchoolApp:user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoading(false);
    }
    loadStorageData();
  }, []);

  async function signIn(email) {
    const mockUser = {
      id: 1,
      name: 'Aluno',
      email,
      role: 'STUDENT',
    };

    setUser(mockUser);
    await AsyncStorage.setItem('@SchoolApp:user', JSON.stringify(mockUser));
  }

  async function signOut() {
    await AsyncStorage.removeItem('@SchoolApp:user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
}