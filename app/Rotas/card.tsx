"use client"

interface props {
    nome: string,
    link: string,
    children?: React.ReactNode,
    onEntrar: () => void,
    isCentered?: boolean,
}

export default function Card({ nome, link, children, onEntrar, isCentered = false }: props) {
    const containerClass = isCentered
        ? "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        : "flex flex-col gap-2 w-[300px] ";

    const cardBodyClass = isCentered
        ? "w-full max-w-md rounded-xl bg-zinc-900 p-6 shadow-2xl"
        : "w-full rounded-lg bg-zinc-800 p-4" ;

    return (
        <div className={containerClass}>
            <div className={cardBodyClass}>
                <p className="text-lg font-semibold text-white">{nome}</p>
                <a
                    href={link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-white block"
                >
                    JGazar
                </a>

                <button
                    className="mt-4 rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-red-600"
                    onClick={onEntrar}
                >
                    {isCentered ? "Fechar" : "Entrar"}
                </button>

                {children}
            </div>
        </div>
    );
}