"use client"

import Logo from "./Rotas/logo";
import Titulo from "./Rotas/titulo";
import Projetos from "./Rotas/projetos";
import Card from "./Rotas/card";
import { useState } from "react";
import Card2 from "./Rotas/card2"

export default function Home() {

  const [entrar, setEntrar] = useState(false)

  return (
    <div className="flex flex-col text-white bg-zinc-700 min-h-screen p-4 gap-6">
      <Logo nome="Pedro DEV" />

      <Titulo titulo="Olá, meu nome é Pedro">
        <p className="text-sm text-gray-200"><br />
          sou desenvolvedor web junior estou aprendendo React, Next.js e Tailwind
         
         também estou aprendendo na parte de backend Node.js <br /> e NestJs, além de bancos de dados como PostgreSQL e ORM prisma.  Estou sempre buscando aprimorar minhas habilidades e aprender <br /> novas tecnologias para me tornar um desenvolvedor mais completo.
        </p>
      </Titulo>

      <Projetos titulo="Aqui mostrarei alguns projetos" />

      <Card
        nome="Entrar"
        link=""
        isCentered={entrar}
        onEntrar={() => setEntrar(!entrar)}
      />
      <Card2
        nome="Entrar"
        link=""
        isCentered={entrar}
        onEntrar={() => setEntrar(!entrar)}
      />
    </div>
  )
}
