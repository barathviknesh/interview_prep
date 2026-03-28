import React, { useState, useMemo } from "react";



export const InputCmp = () => {
    const [text, setText] = useState("");

    function debounce(func: any, delay: number) {
        let timeout: any;
        return function (...args: any[]) {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                func(...args);
            }, delay);
        };
    }

    const update = (e: any) => {
        setText(e)
    }

    const search = useMemo(() => debounce(update, 200), [])

    function throttle(func: any, delay: number) {
        let lastCall = 0;
        return function (...args: any[]) {
            const now = new Date().getTime();
            if (now - lastCall >= delay) {
                lastCall = now
                func(...args)
            };
        }
    }

    const handleCli = () => { console.log("Clicked..!") }
    const handleClick = useMemo(() => throttle(handleCli, 900), [])

    return (
        <>
            <h1>Input Cmp</h1>
            <input
                placeholder="Type..."
                value={text}
                onChange={(e) => search(e.target.value)}
            />
            <h1>{text}</h1>
            <button onClick={handleClick}>Throttle</button>
        </>
    )
} 