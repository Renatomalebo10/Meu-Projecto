import { Metadata } from "next";

export const metadata:Metadata = {
  title: "Página Inicial",
  description: "Conheça página agora."
}

export default function Home() {
  return (
    <>
       <div>
        <h1 className={'text-2xl text-blue-50'}>Hello world Next.js</h1>
       </div>
    </>
  );
}
