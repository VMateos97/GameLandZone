import '../styles/Library.css'
import Game from '../components/Game'

function Library(){
    return(
        <>
            <div className='contenedor-imagenes'>
                <Game 
                tituloJuego='Crash Bandicoot 4: It´s About Time' 
                portadaJuego='crash' />
                <Game 
                tituloJuego='Halo Infite' 
                portadaJuego='haloinfinite' />
                <Game 
                tituloJuego='FC 25' 
                portadaJuego='fc25' />
                <Game 
                tituloJuego='Call Of Duty: Black Ops 7' 
                portadaJuego='codbo7' />
                <Game 
                tituloJuego='Forza Horizon 5' 
                portadaJuego='forzahorizon5' />
                <Game 
                tituloJuego='Little Nightmares II' 
                portadaJuego='little2' />
                <Game 
                tituloJuego='WWE 2K25' 
                portadaJuego='wwe2k25' />
            </div>
        </>
    )
}

export default Library