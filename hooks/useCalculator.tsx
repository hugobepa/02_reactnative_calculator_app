import { useEffect, useState } from "react";


enum Operator {
    add = '+',
    subtract = '-',
    multiply = 'x',
    divide = '÷',

}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0')
    const [number, setNumber] = useState('0')
     const [prevNumber, setPrevNumber] = useState('0')

    //const lastOperation = useRef<Operator>();

    useEffect(() => {
     //TODO: calcular subresultado
        setFormula(number);

    }, [number])
    

    const buildNumber = (numberString: string) =>{

       if(number.includes('.') && numberString === '.')  return;

       if(number.startsWith('0') || number.startsWith('-0')){

        if(numberString === '.'){
            return setNumber(number + numberString)
        }
            //evaluar si es otro cero y no hay punto
            if(numberString === '0' && number.includes('.')){
                return setNumber(number + numberString)
            }
            //evaluar si es diferente de cero, no hay punto y es el primero numero
            if( numberString !== '0' && !number.includes('.')){
                return setNumber(numberString);
            }

            //evitar muchos 0
            if(numberString === '0' && !number.includes('.')){
                return
            }
            
            return(number + numberString)
       }

       setNumber(number + numberString)
    }


    return{
        //Props
        formula,
        number,
        prevNumber,

        //Methods
        buildNumber,
    }
}