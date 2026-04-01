"use client"

interface props {               
    titulo: string,
    children?: React.ReactNode,
}
export default function projetos({titulo, children}: props) {
    return (                    

        <div className="flex flex-col gap-2">
            
            <h2 className="text-2xl font-semibold">{titulo}</h2>
            {children}
        </div>
    )
}