import {useState} from "react";

function Counter(){
    const [count,setCount]=useState(0);

    //fn to modify state
    const increment=()=>{
        setCount((currentCount) => currentCount + 1);
    }
    const decrement=()=>{
        setCount((currentCount) => currentCount - 1);
    }

    return(
        <div className="bg-green-700 px-6 py-3 text-white">
            <p>Count: {count}</p>
            <button type="button" onClick={increment}>Increase</button>
            <button type="button" onClick={decrement} className="ml-3">Decrease</button>
        </div>
    )
}

export default Counter;
