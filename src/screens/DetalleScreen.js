/** src/screens/DetalleScreen.js */
import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

function DetalleScreen() {
    const route = useRoute();
    const navigation = useNavigation();

  /** Obtiene los parámetros pasados desde la pantalla de Inicio */
    const { nombreParam, contadorParam } = route.params;

    return (
    <View style={styles.container}>
        <Text style={styles.title}>Pantalla de Detalle</Text>

        <View style={styles.dataContainer}>
        <Text style={styles.label}>Nombre recibido:</Text>
        <Text style={styles.data}>{nombreParam || 'No se proporcionó nombre'}</Text>
        </View>

        <View style={styles.dataContainer}>
        <Text style={styles.label}>Valor del contador recibido:</Text>
        <Text style={styles.data}>{contadorParam}</Text>
        </View>
    
        <View style={styles.buttonContainer}>
        <Button
        title="Volver a Inicio"
        onPress={() => navigation.goBack()}
        color="#6200ee"
        />
    </View>
    </View>
);
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    },
    title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    },
    dataContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
    },
    label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    },
    data: {
    fontSize: 18,
    marginTop: 5,
    color: '#000',
    },
    buttonContainer: {
    marginTop: 20,
    }
});

export default DetalleScreen;