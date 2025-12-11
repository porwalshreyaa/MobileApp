import React, { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { Ionicons } from '@expo/vector-icons';


export default function Index() {
  return (<View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.h1}>Good afternoon!</Text>
      <Text style={styles.subhead}>Ready to code?</Text>
    </View>
    <View style={styles.main}>
      <Text style={styles.h1}>Your progress</Text>
      <View style={styles.blocks}>
        <View style={styles.childBlocks}>
          <Text style={styles.h2}>Total XP <Ionicons name="star" color="orange" /></Text>
          <Text style={styles.value}>1,012</Text>
        </View>
        <View style={styles.childBlocks}>
          <><Text style={styles.h2}>Live Challenges <Ionicons name="trophy" color="green" /></Text></>
          <Text style={styles.value}>4</Text>
        </View>
      </View>

    </View>
  </View>)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'black'
  },
  header: {
    borderBottomWidth: 1,
    width: '100%',
    height: 'auto',
    backgroundColor: '#0F0F0F',
    borderBottomColor: '#444444',
    borderTopColor: '#000000',
    borderTopWidth: 10,
    paddingStart: 15,
    paddingTop: 30,
    paddingBottom: 18,
    paddingEnd: 15,
    marginTop: 5,
  },
  h1: {
    color: '#f5f5f5',
    fontSize: 22,
    fontWeight: 'bold'
  },
  subhead: {
    color: '#c9c9c9',
    fontWeight: 'condensedBold',
    fontSize: 12,

  },
  main: {
    borderWidth: 1,
    width: '100%',
    height: 'auto',
    paddingStart: 18,
    paddingTop: 15,
    paddingBottom: 20,
    paddingEnd: 15,
  },
  blocks: {
    // backgroundColor: "green",
    flexDirection: 'row',
    gap:10,
    marginTop: 10
  },
  childBlocks: {
    padding: 10,
    borderColor: '#444444',
    borderWidth: 2,
    backgroundColor: '#0F0F0F',
    borderRadius: 15,
    width:'50%',
     
  },
  h2: {
    color: '#c9c9c9',
    fontSize: 14,
    fontWeight:'bold'
  },
  value: {
    color: '#c9c9c9',
    fontSize: 22,
    fontWeight: 'bold'
  }

  // footer: {
  //     borderWidth: 1,
  //     width:'100%',
  //     height: 80,
  //     backgroundColor: '#0F0F0F',
  // },

})