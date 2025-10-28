import { StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-web';

export default function App() {
  return (
    <View style={{ flexDirection:'column', height:300, width:'80%',justifyContent: 'space-around', alignItems: 'stretch',padding:20 }}>
      <View style={{flex:2, backgroundColor:'red',  justifyContent:'center', alignItems:'center' }}>
        <Text>1</Text>
      </View>
      <View style={{flex:2, backgroundColor:'blue',  justifyContent:'center', alignItems:'center' }}>
        <Text>2</Text>
      </View>
      <View style={{flex:3, backgroundColor:'green',  justifyContent:'center', alignItems:'center' }}>
        <Text>3</Text>
      </View>
    </View>
  );
}


