import React, { useEffect, useState } from "react";



export const UseEffectHook = () => {

    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("Effect started ✅");
        const timer = setInterval(() => {
            console.log("Timer running ⏱️");
            setCount((count) => count + 1)
        }, 2000);
        return () => { console.log("Cleanup called 🧹"); clearInterval(timer); }
    }, [])

    return (<>
        <h1>UseEffect Hook:</h1>
        <p>{count}</p>
    </>)
}