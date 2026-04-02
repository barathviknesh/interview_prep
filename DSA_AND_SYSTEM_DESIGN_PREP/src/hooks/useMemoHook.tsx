import React, { useEffect, useMemo, useState } from "react";



export const UseMemoHook = () => {
    const [count, setCount] = useState(0);
    const [txt, setTxt] = useState("")
    const calc = (c: number) => {
        console.log("called memo func")
        let r = 0;
        for (let i = 0; i < 1e6; i++) {
            r = c * 2
        }

        return r
    }
    const result = useMemo(() => {
        return calc(count)
    }, [count])
    return (<>
        <h1>UseMemoHook Hook:</h1>
        <h1>{result}</h1>
        <input
            value={txt}
            onChange={(e) => setTxt(e.target.value)}
        />
        <button onClick={() => setCount((count) => count + 1)}>+</button>
    </>)
}