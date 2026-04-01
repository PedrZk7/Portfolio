"use client"
import {useState, useMemo} from  "react"

interface props {
    nome: string,
    children?: React.ReactNode,
}

export default function Logo({nome, children}: props) {
    return (
        <div className="flex mt-6 top-2 right-2">
          <div className="flex items-center gap-3 absolute fixed top-2">
            <img src="https://cdn.discordapp.com/attachments/1472737225665155270/1488680239575076934/WhatsApp_Image_2026-03-31_at_20.04.33.jpeg?ex=69cda903&is=69cc5783&hm=e3b69aa96d039a1cca1a39a6efc8ae82fe8dfaec0a594ae2d4c83ae2e886bd83&" alt="Logo"
             className="w-10 h-10 rounded-full "/>
            <span className="">{nome}</span>
            {children}
            </div>
        </div>
    )
}