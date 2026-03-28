import React, { useState } from "react";



export const CounterCmp = () => {
    const [count, setCount] = useState(0);



    return (
        <>
        <h1>Counter Cmp</h1>
        <h2>{count}</h2>
        <button onClick={()=>setCount((count) => count - 1)}>{"-"}</button>
        <button onClick={()=>setCount((count) => count + 1)}>{"+"}</button>
        <button onClick={()=>setCount((count) => count + 5)}>{"+5"}</button>
        </>
    )
} 