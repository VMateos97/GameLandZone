import '../styles/VistaJuego.css'
import DetallesJuego from '../components/DetallesJuego'
import ResponsiveAppBar from '../components/ResponsiveAppBar'

function VistaJuego(){
    return(
        <>
            <ResponsiveAppBar />
            <DetallesJuego fondoJuego='crash'/>
        </>
    )
}

export default VistaJuego