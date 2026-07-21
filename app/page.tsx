import { Metadata } from "next";
import Image from "next/image";

export const metadata:Metadata = {
  title: "Página Inicial",
  description: "Conheça página agora."
}

export default function Home() {
  return (
    <>
       <div>
        <h1>Hello world Next.js</h1>
        <Image src="/images/Captura de ecrã de 2026-06-12 14-17-25.png" width={200} height={200} alt="Design de um portifolio"/>
       </div>
    </>
  );
}
