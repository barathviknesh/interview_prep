import React, { useState } from "react";



export const HocCmp = (Component: React.ComponentType) => {

    return (props:any) => {
        return (
            <>
                <h1>NAVBAR</h1>
                <Component {...props}/>
            </>
        )
    }

} 