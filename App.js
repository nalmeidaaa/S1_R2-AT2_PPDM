import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, Button, Alert, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center' }}>
      <ScrollView style={{ flex: 1, width: '100%' }}>
        <View style={styles.container}>
          <StatusBar style="auto" />

          <Image
            source={{ uri: "https://image2url.com/r2/default/images/1773419985997-cfac1509-cdab-4cbb-a152-87d71a316341.png" }}
            style={{ width: '97%', height: 200, marginVertical: 5 }}
          />

          <Text style={styles.titulo}>Cadastro de usuário</Text>

          <Text style={styles.campo}>  Nome</Text>
          <TextInput placeholder='Digite seu nome' style={styles.input} />

          <Text style={styles.campo}>  Email</Text>
          <TextInput placeholder='Digite seu email' style={styles.input} keyboardType='email-address' />

          <Text style={styles.campo}>  Telefone</Text>
          <TextInput placeholder='Digite seu telefone' style={styles.input} keyboardType='phone-pad' />

          <Text style={styles.campo}>  Nascimento</Text>
          <TextInput placeholder='Digite sua data de nascimento' style={styles.input} />

          <Pressable
            style={styles.botao}
            onPress={() => Alert.alert('Sucesso', 'O registro foi salvo com sucesso!')}
          >
            <Text style={styles.textBotao}>Salvar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#000000'
  },
  container: {
    // Estilo do Card
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1, // Borda ao redor          
    borderColor: '#c6c6c6',
    alignSelf: 'center',
    width: '90%', // Centralizado na tela            
    // Sombra (iOS e Android)
    elevation: 5,
    margin: '20%',
  },
  input: {
    width: '95%', // 95% da largura do card            
    alignSelf: 'center', // Centralizado     
    borderWidth: 1,
    borderColor: '#d9d9d9',
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
  },
  botao: { // Estilo para o Pressable                   
    backgroundColor: '#003bd0',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    width: '95%',
    alignSelf: 'center'
  },
  campo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000'
  },
    textBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});