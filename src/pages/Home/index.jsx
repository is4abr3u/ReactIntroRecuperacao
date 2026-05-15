import { Link } from 'react-router-dom'
import './style.css'

function Home() {
    return (
        <>
        <h1>Bem vindo ao Home</h1>
        <h2>Navegue pelas páginas: Locais do mundo e Operações básicas da matemática</h2>
        <Link to= '/Ex01'>
        <button> Vá Locais do mundo</button>
        </Link>

            <Link to='/Ex02'>
                <button> Vá para Operações básicas da matemática</button>
            </Link>
        </>
    )
}

export default Home