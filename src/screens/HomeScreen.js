import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  ActivityIndicator, 
  TouchableOpacity, 
  Linking, 
  StyleSheet, 
  SafeAreaView 
} from 'react-native';

const API_URL = "https://api.sampleapis.com/codingresources/codingResources";

export default function HomeScreen() {
  const [recursos, setRecursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [error, setError] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");

  useEffect(() => {
    async function buscarRecursos() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Erro na requisição: ${response.status}`);
        }
        const data = await response.json();
        if (Array.isArray(data)) {
          setRecursos(data);
        } else {
          throw new Error("Formato de dados inesperado da API.");
        }
      } catch (error) {
        console.error("Falha ao buscar recursos:", error);
        setError(error.message);
      } finally {
        setCarregando(false);
      }
    }

    buscarRecursos();
  }, []);

  const recursosFiltrados = recursos.filter((recurso) => {
    const titulo = recurso.title || recurso.description || "";
    return titulo.toLowerCase().includes(termoBusca.toLowerCase());
  });

  const abrirLink = (url) => {
    if (url) {
      Linking.openURL(url).catch(err => console.error("Erro ao abrir link", err));
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title || item.description}</Text>
      
      <Text style={styles.cardDescription} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={styles.infoContainer}>
        <Text style={styles.infoLabel}>Tipo: </Text>
        <Text style={styles.infoValue}>{item.types?.join(", ")}</Text>
      </View>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => abrirLink(item.url)}
      >
        <Text style={styles.buttonText}>Acessar Recurso</Text>
      </TouchableOpacity>
    </View>
  );

  if (carregando) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={styles.loadingText}>Carregando recursos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Erro: {error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Materiais de Estudo</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Buscar pelo nome"
          value={termoBusca}
          onChangeText={setTermoBusca}
          placeholderTextColor="#9ca3af"
        />
        <Text style={styles.counterText}>
          {recursosFiltrados.length} encontrados
        </Text>
      </View>

      <FlatList
        data={recursosFiltrados}
        keyExtractor={(item) => item.id || Math.random().toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum recurso encontrado.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
  },
  errorText: {
    color: 'red',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: 'white',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  counterText: {
    marginTop: 8,
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'right',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 12,
    lineHeight: 20,
  },
  infoContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoLabel: {
    fontWeight: 'bold',
    color: '#374151',
  },
  infoValue: {
    color: '#374151',
  },
  button: {
    backgroundColor: '#0993eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#6b7280',
    fontSize: 16,
  }
});