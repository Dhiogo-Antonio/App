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
      <Text>{item}</Text>
      <Button title='Deletar' onPress={()=>deletar(index)}></Button>
    </View>)}
    

    </View>



    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  titulo:{
    fontSize:40,
    alignSelf:'center',
    marginTop:50
  },
  input:{
    borderWidth:1,
    width:'60%'
  },
  boxInput:{
    flexDirection:'row',
    justifyContent:'space-between',
    margin:20
  },
  border:{
    borderBottomWidth:1,
    marginTop:10,
  },
  lista:{
    marginLeft:20,
    marginTop:10,
    fontSize:20
  },
  listaRender:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginRight:20,
    marginTop:40,
    marginLeft:20
  }
});
