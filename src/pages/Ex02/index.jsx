import { useState } from 'react'
import './style.css'
import { Link } from 'react-router-dom'

function Ex02() {
     const [valor, setValor] = useState("")
     const [valor1, setValor1] = useState("")
    const [resultado, setResultado] = useState()
    const [resultado1, setResultado1] = useState()
    const [resultado2, setResultado2] = useState()
    const [resultado3, setResultado3] = useState()
    function conta(event) {
        event.preventDefault()
        console.log()
        setResultado(Number(valor)+Number(valor1))
        setResultado1(Number(valor)-Number(valor1))
        setResultado2(Number(valor)*Number(valor1))
        setResultado3(Number(valor)/Number(valor1))
    }

    return (
        <div>
            <div>
            <h1>Bem vindo as operaçoes básicas</h1>
            <Link to='/'>
                <button> Volte para o Home</button>
            </Link>
            <Link to= '/Ex01'>
        <button> Vá Locais do mundo</button>
        </Link>
 <h2>Para somar siga as intruções</h2>
            <form onSubmit={conta}>
                <label> Digite o valor 0:</label>
                <input type="number"
                    value={valor}
                    onChange={(event) => setValor(event.target.value)}
                />

                <label> Digite o valor 1:</label>
                <input type="number"
                    value={valor1}
                    onChange={(event) => setValor1(event.target.value)}
                />

                <button type='submit'>SOME</button>
                <button type='submit'>DIMUNIA</button>
                <button type='submit'>MULTIPLIQUE</button>
                <button type='submit'>DIVIDA</button>
            </form>
            <p>{resultado}</p>
            <p>{resultado1}</p>
            <p>{resultado2}</p>
            <p>{resultado3}</p>

            </div>
</div>
            
        
    )
}

export default Ex02