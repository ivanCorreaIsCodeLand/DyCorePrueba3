import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

export default function App() {
  const [elementos, setElementos] = useState<string[]>([]);
  const [nuevoElemento, setNuevoElemento] = useState('');

  const agregarElemento = () => {
    if (nuevoElemento.trim() === '') return; // Validación simple
    setElementos([...elementos, nuevoElemento]);
    setNuevoElemento('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Prueba Tecnica 3 FrontEnd Ivan Sala</Text>
      <Text style={styles.subtitulo}>
        Tarea 1: Crear una aplicación simple en React Native que muestre una lista de elementos y
        permita agregar nuevos elementos mediante un formulario.
      </Text>

      <Text style={styles.subtitulo}>
        Requisitos:
        - Utilizar hooks de estado para manejar la lista de elementos.
        - Implementar un formulario simple para agregar nuevos elementos
      </Text>

      <Text style={styles.titulo}>Mi Lista:</Text>

      <FlatList
        data={elementos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
      />

      <TextInput
        style={styles.input}
        placeholder="Escribe un nuevo elemento"
        placeholderTextColor="#aaa"
        value={nuevoElemento}
        onChangeText={setNuevoElemento}
      />

      <TouchableOpacity style={styles.boton} onPress={agregarElemento}>
        <Text style={styles.botonTexto}>Agregar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#121212',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#00e0ff',
  },
  subtitulo: {
    fontSize: 16,
    marginBottom: 15,
    color: '#e0e0e0',
  },
  item: {
    fontSize: 18,
    marginVertical: 5,
    padding: 12,
    backgroundColor: '#1f1f1f',
    color: '#fff',
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#00e0ff',
    padding: 12,
    marginVertical: 20,
    borderRadius: 10,
    backgroundColor: '#1f1f1f',
    color: '#fff',
    fontSize: 16,
  },
  boton: {
    backgroundColor: '#00e0ff',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#00e0ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 5, // para Android
  },
  botonTexto: {
    color: '#121212',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
