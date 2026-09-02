import { useState } from 'react'
import { CounterContext } from './CounterContext'

function ContextProvider({ children }) {

   // states
   const [counter, setCounter] = useState(0);

   // functions
   const changeCounter = () => {
      setCounter(prev => prev + 1);
   }
   return (
      <CounterContext.Provider
         value={{
            counter,
            changeCounter,
         }}
      >
         {children}
      </CounterContext.Provider>
   )
}

export default ContextProvider;
