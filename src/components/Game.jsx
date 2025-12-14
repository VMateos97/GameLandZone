import '../styles/Game.css'
import { Link } from 'react-router-dom'

function Game({ tituloJuego, portadaJuego }){
    return(
        <>
            <div className='contenedor-imagenes'>
                <div className='contenedor_principal_juego'>
                    <div className='contenedor_titulo_juego'>
                         <h5 className="nombre_juego bungee-regular">
                            {tituloJuego}
                        </h5>
                    </div>
                    <div>
                        <Link to='/vistajuego'>
                            <div className='contenedor'>
                                <img className='imagen_juego' src={`../assets/portada-${portadaJuego}.jpg`} alt='Portada del videojuego' />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Game