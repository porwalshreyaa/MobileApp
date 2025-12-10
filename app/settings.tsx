import { StyleSheet, Text, TextInput, View, Button } from 'react-native'
import React, { useState } from 'react'

const settings = () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [username, setUserName] = useState('');
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [randomrepoName, setRandomRepoName] = useState('');

    const fetchRepo = () =>{
        fetch(`https://api.github.com/users/${username}/repos`)
        .then(response=> response.json())
        .then(data=>setRandomRepoName(data[Math.floor(Math.random() * data.length)].name))
        .catch(error=> console.error(error))
    }
  return (
    <View style = {styles.container}>
      <Text>settings</Text>
      <TextInput 
      style={styles.input}
      value={username}
      onChangeText={setUserName}
      placeholder='Enter Your Github Username'
      />
      <Button
      title="Fetch Repos"
      onPress={fetchRepo}>
      </Button>
        <Text style={styles.repoName}>Random Repo:</Text>
        <Text style={styles.repoName}>{randomrepoName}</Text>

    </View>
  )
}

export default settings

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: "center",
        alignItems:'center',
    },
    input: {
        width:'80%',
        height:50,
        borderBlockColor: 'gray',
        borderWidth: 1,
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
        marginTop:10,
        backgroundColor: 'white'
    },
    repoName: {
        fontSize:20,
        marginTop:10,

    }
})