import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const EditProfile = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>EditProfile</Text>
    </View>
  )
}

export default EditProfile

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0'
    },
    text: {
        fontSize: 24,
        color: '#333'
    }
})