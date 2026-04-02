import React, { useEffect, useRef } from "react";



export const UseRefHook = () => {

    const inputRef = useRef<any>(null);

    useEffect(() => {
        inputRef.current.focus();
    }, [])

    return (<>
        <h1>UseRef Hook:</h1>
        <input
            ref={inputRef}
            placeholder="Type Here!"
        />
    </>)
}