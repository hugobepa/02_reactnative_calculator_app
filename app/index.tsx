import { globalStyles } from '@/styles/global-styles'
import React from 'react'
import { Text, View } from 'react-native'

const CalculatorApp = () => {
  
    
  return (
    <View style={globalStyles.calculatorContainer}>
      <Text
      style={globalStyles.mainResult}
      numberOfLines={1}
      adjustsFontSizeToFit
      >CalculatorApp</Text>
       <Text
      style={globalStyles.subResult}
      >CalculatorApp</Text>
    </View>
  )
}

export default CalculatorApp