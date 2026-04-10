import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

const dado1 = require('./assets/dado1.jpeg');
const dado2 = require('./assets/dado2.jpeg');
const dado3 = require('./assets/dado3.jpeg');
const dado4 = require('./assets/dado4.jpeg');
const dado5 = require('./assets/dado5.jpeg');
const dado6 = require('./assets/dado6.jpeg');

export default function App() {
  const [numeroAtual, setNumeroAtual] = useState(1);
  const [numeroAnterior, setNumeroAnterior] = useState(0);

  function rolarDado() {
    let novoNumero = numeroAtual;

    do {
      novoNumero = Math.floor(Math.random() * 6) + 1;
    } while (novoNumero === numeroAtual);

    setNumeroAnterior(numeroAtual);
    setNumeroAtual(novoNumero);
  }

  function pegarImagem() {
    if (numeroAtual == 1) return dado1;
    if (numeroAtual == 2) return dado2;
    if (numeroAtual == 3) return dado3;
    if (numeroAtual == 4) return dado4;
    if (numeroAtual == 5) return dado5;
    return dado6;
  }

  function pegarCorFundo() {
    if (numeroAtual == 1) return '#d0f0c0';
    if (numeroAtual == 2) return '#c0e8f0';
    if (numeroAtual == 3) return '#f0e8c0';
    if (numeroAtual == 4) return '#e07b39';
    if (numeroAtual == 5) return '#c0392b';
    return '#6c3483';
  }

  return (
    <View style={[styles.container, { backgroundColor: pegarCorFundo() }]}>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>Rolador de Dado</Text>

      <Image source={pegarImagem()} style={styles.imagemDado} />

      <Text style={styles.resultado}>Você sorteou o número {numeroAtual}!</Text>

      <TouchableOpacity style={styles.botao} onPress={rolarDado}>
        <Text style={styles.textoBotao}>Rolar Dado</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  imagemDado: {
    width: 180,
    height: 180,
  },

  resultado: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },

  anterior: {
    fontSize: 16,
    color: '#555',
  },

  botao: {
    backgroundColor: '#333',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
  },

  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});