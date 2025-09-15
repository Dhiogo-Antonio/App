import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';


export default function App() {
  const [texto, setTexto]= useState('')
  const [lista, setLista]= useState([])

  function deletar(indexParameter){
    const listaFiltrada = lista.filter((_, index)=>index !== indexParameter)
    setLista(listaFiltrada)
  }

  function pegarTexto(entradaTexto){
    setTexto(entradaTexto)
    
  }

  function adicionarTexto(){
    setLista([...lista,texto])
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>TAREFAS</Text>

      <View style={styles.boxInput}>
      <TextInput style={styles.input} placeholder='digite algo...' onChangeText={pegarTexto}></TextInput>
      <Button title='Adicionar' onPress={adicionarTexto}></Button>
    </View>

    <View style={styles.border}></View>

    {lista.map((item,index)=><View style={styles.listaRender} key={index}>
      <Text style={styles.textoTarefa}>{item}</Text>
      <Button style={styles.botaoDelete} title='Deletar' onPress={()=>deletar(index)}></Button>
    </View>)}
    

    </View>



    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    alignSelf: 'center',
    marginBottom: 20,
  },
  boxInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  textoBotao: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  listaRender: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  textoTarefa: {
    fontSize: 18,
    color: '#333',
  },
  

});