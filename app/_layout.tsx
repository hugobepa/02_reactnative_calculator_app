//https://docs.expo.dev/develop/user-interface/fonts/#how-to-choose-between-otf-and-ttf
import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const RootLayout =  () => {

  const[loaded,error] = useFonts({
     Spacemono:  require('../assets/fonts/SpaceMono-Regular.ttf')
  })

 


  return (
    <View>
      <Text>Rootlayout</Text>
      <Slot />
    </View>
  )
}

export default RootLayout

