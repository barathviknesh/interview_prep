import React, { useState } from "react";



export const TodoCmp = () => {
    const [text, setText] = useState("");

    const [todo, setTodo] = useState<any>([]);

    const save = () => {
        setTodo([...todo, { task: text, completed: false }])

    }

    return (
        <>
            <h1>TODO:</h1>
            <input
                placeholder="Type..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button onClick={() => save()}>Save</button>
            <ul >
                {todo?.map((val: any, id: any) => <>
                    <li id={id}>{val.task}</li>
                    <button onClick={() => { setTodo(prev => prev.filter((_, i) => i !== id)) }}>X</button></>)}
            </ul>
        </>
    )
} 