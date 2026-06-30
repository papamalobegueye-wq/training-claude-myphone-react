import { useState } from "react";


interface CounterProps {
    label: string;
    initialValue: number;
}


function Counter ({ label, initialValue }: CounterProps) {

    const [count, setCounter] = useState (initialValue)
  return (
    <div>
        <p>{label}</p>
        <button onClick={() => setCounter(count + 1)}>Counter is {count}</button>
    </div>
  )
}
export default Counter
