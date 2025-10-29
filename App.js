import { StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native';
import React from 'react';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = React.useState('');
  const [courseGoals, setCourseGoals] = React.useState([]);
  function handleGoalText(enteredText){
    setEnteredGoalText(enteredText);
    console.log(enteredText);
  }
  function addGoalHandler(){
    setEnteredGoalText('');
    setCourseGoals((currentGoals)=>[...currentGoals, enteredGoalText]);
   
  }
   console.log("Goal added", courseGoals);
  return (
    <View style={styles.appContainer}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.textInput} placeholder="Enter text here" onChangeText={handleGoalText} />
        <Button title="Add Goal" onPress={addGoalHandler}/>
      </View>
      {courseGoals.map((goalText,index)=>(
        <View key={index} style={styles.goalContainer}>
          <Text style={styles.goalText}>{goalText}</Text>
        </View>
      ))}
      
    </View>
  );
}


const styles = StyleSheet.create({
  appContainer:{
    flex:1,
    paddingTop:50,
    paddingHorizontal:16
  },
  inputContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:24,
    borderBottomWidth:1,
    borderBottomColor:'#cccccc',
    paddingBottom:16
  },
  textInput:{
    borderWidth:1,
    borderColor:'#cccccc',
    width:'70%',
    marginRight:8,
    padding:8
  },
  goalContainer:{
    flex:4,
   
    
    adding:8,
    borderRadius:6,
    
  },
  goalText:{
    margin:8,
    padding:8,
    borderRadius:6,
    backgroundColor:'#5e0acc',
    color:'white',
    fontSize:16
  }
})
