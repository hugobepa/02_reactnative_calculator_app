import { Colors } from '@/constants/theme';
import { globalStyles } from '@/styles/global-styles';
import React from 'react';
import { View } from 'react-native';
import CalculatorButton from '../components/CalculatorButton';
import ThemeText from '../components/ThemeText';

const CalculatorApp = () => {
  
    
  return (
    <View style={globalStyles.calculatorContainer}>
     {/**Resultados */}
      <View style={{paddingHorizontal: 30,marginBottom: 20}}>
           <ThemeText variant ='h1'>CalculatorApp</ThemeText>
          <ThemeText variant ='h2'>CalculatorApp</ThemeText>
      </View>
      
       {/**Filas de botones */}

       <View style={globalStyles.row}>
          <CalculatorButton label={'c'} blackText color={Colors.lightGray} onPress={()=>console.log('c') } />
           <CalculatorButton label={'+/-'} blackText color={Colors.lightGray} onPress={()=>console.log('+/-') }  />
            <CalculatorButton label={'del'} blackText color={Colors.lightGray} onPress={()=>console.log('del')} />
             <CalculatorButton label={'÷'} onPress={()=>console.log('÷')}/>
       </View>



    </View>
  )
}

export default CalculatorApp