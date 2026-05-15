import { Link } from 'react-router-dom'
import './style.css'
import { useState } from 'react'

function Ex01() {

    const [valor, setValor] = useState("")
    const [resultado, setResultado] = useState()
    function conta(event) {
        event.preventDefault()
        console.log()
        setResultado(Number(valor)*0.2)
    }

    return (
        <>
            <h1>Bem vindo a Locais do mundo</h1>
            <Link to='/Ex02'>
                <button> Vá para Operações básicas da matemática</button>
            </Link>
            <Link to='/'>
                <button> Volte para o Home</button>
            </Link>

            <h2>Veja os locais do mundo:</h2>

            <h2>ITÁLIA:</h2>
            <h4>A Itália, país europeu com uma longa costa mediterrânea, deixou uma marca poderosa na culinária e na cultura ocidentais. A capital, Roma, é sede do Vaticano e abriga obras de arte monumentais e ruínas antigas.</h4>
<img src='https://viagemeturismo.abril.com.br/wp-content/uploads/2016/10/177493849.jpeg?quality=70&strip=info&w=925&w=900'/>
        </>
       
    )
}

export default Ex01