import "./Componentes.css"
import Logo from "../assets/logo.png";

export default function Componentes(){

    return (
        <>
        <h1 id="titulo">MEU PROJETO REACT</h1>
        <img src={Logo} className="logo" alt="Vite logo" id="foto" />
        <p id="texto">Com bastante dificuldade conseguir realizar esta atividade!</p>
        </>
    )
}