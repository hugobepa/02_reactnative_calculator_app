import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { View } from 'react-native';
import ThemeText from '../components/ThemeText';

const CalculatorApp = () => {
  
    
  return (
    <View style={globalStyles.calculatorContainer}>
      <ThemeText
        variant ='h1'
      >CalculatorApp</ThemeText>
       <ThemeText
        variant ='h2'
      >CalculatorApp</ThemeText>

      <ThemeText >
          hola mundo
      </ThemeText >
    </View>
  )
}

export default CalculatorApp