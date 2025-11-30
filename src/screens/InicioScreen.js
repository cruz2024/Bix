/** src/screens/InicioScreen.js */
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function InicioScreen() {
  const navigation = useNavigation();

  /** El ejercicio A y su valor */
  const [nombre, setNombre] = useState('');
  const mensajeBienvenida = nombre ? `¡Bienvenido, ${nombre}!` : 'Por favor, ingresa tu nombre';

  /** El ejercicio B y sus cambio de color porporal */
  const colores = ['#f0f0f0', '#d4e6f1', '#d1f2eb', '#fdebd0'];
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    /** Mi configura de intervalo para cambiar el color cada 2 segundos */
    const intervalo = setInterval(() => {
      setColorIndex(prevIndex => (prevIndex + 1) % colores.length);
    }, 2000);

    /** Mi función de limpieza: se ejecuta cuando el componente se desmonta para evitar fugas de memoria. */
    return () => clearInterval(intervalo);
  }, []); /** El array vacío asegura que el efecto se ejecute solo una vez al montar. */

  /** El efecto en el ejercicio C */
  const [isPressed, setIsPressed] = useState(false);

  /**El estado para compartir entre pantallas */
  const [contador, setContador] = useState(0);

  const handleNavigateToDetail = () => {
    /** Lavega a la pantalla "Detalle" y pasa los parámetros */
    navigation.navigate('Detalle', {
      nombreParam: nombre,
      contadorParam: contador,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colores[colorIndex] }]}>
      <Text style={styles.title}>Funcionalidades</Text>

      {/** La signación de valor A */}
      <View style={styles.section}>
        <Text style={styles.label}>Ingreso mi nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe aquí tu nombre"
          value={nombre}
          onChangeText={setNombre}
        />
        <Text style={styles.welcomeMessage}>{mensajeBienvenida}</Text>
      </View>

      {/** Efecto al pulsar C */}
      <View style={styles.section}>
        <Text style={styles.label}>Presiona el botón</Text>
        <TouchableOpacity
          style={[
            styles.effectButton,
            { backgroundColor: isPressed ? '#e74c3c' : '#3498db', opacity: isPressed ? 0.6 : 1 }
          ]}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
        >
          <Text style={styles.buttonText}>Mantén Presionado</Text>
        </TouchableOpacity>
      </View>
      
      {/** Estado para compartir */}
      <View style={styles.section}>
        <Text style={styles.label}>El contenedor: {contador}</Text>
        <Button title="Incrementar Contador" onPress={() => setContador(contador + 1)} />
      </View>

      {/** Botón para navegar */}
      <View style={styles.section}>
        <Button
          title="Ir a Pantalla de Detalle"
          onPress={handleNavigateToDetail}
          color="#6200ee"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 25,
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  welcomeMessage: {
    marginTop: 10,
    fontSize: 16,
    fontStyle: 'italic',
  },
  effectButton: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default InicioScreen;