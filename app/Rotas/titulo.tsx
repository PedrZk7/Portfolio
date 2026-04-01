"use client"

import {useState, useMemo} from  "react"

interface props {
    titulo: string,
    
    children: React.ReactNode,
}

export default function titulo({ titulo, children}: props) {

    return (
        <div className="flex flex-col gap-2 text-red-500">
            <h1 className="text-2xl font-bold">{titulo}</h1>

            {children}
        </div>
    )
}
