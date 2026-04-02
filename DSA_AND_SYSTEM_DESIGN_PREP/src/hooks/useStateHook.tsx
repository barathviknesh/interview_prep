import React, { useEffect, useRef, useState } from "react";



export const UseStateHook = () => {
    const [count, setCount] = useState(0);
    const prevCount = useRef<any>(null);

    useEffect(() => {
        prevCount.current = count;
    }, [count])

    return (<>
        <h1>UseRef Hook:</h1>
        <button onClick={() => setCount((count) => count - 1)}>-</button>
        <h1>{count}</h1>
        <h1>{prevCount.current}</h1>
        <button onClick={() => setCount((count) => count + 1)}>+</button>
    </>)
}