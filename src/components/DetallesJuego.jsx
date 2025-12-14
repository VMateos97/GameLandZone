import '../styles/DetallesJuego.css'
import Carousel from './CarouselImages'

function DetallesJuego({ fondoJuego }) {
  return (
    <>
      <div className='contenedor_background'>
        <img className='imagen_fondo' src={`../assets/fondos_juegos/fondo_${fondoJuego}.jpg`} alt='' />
        <div className='informacion_juego'>
          <p className='texto_juego'>Los retorcidos villanos Neo Cortex y el Dr. N. Tropy por fin han escapado de la prisión interdimensional y han dejado un agujero del tamaño de un científico malvado en el universo. Ahora, su plan no solo reside en conquistar esta dimensión, quieren conquistarlas todas, y depende de Crash y Coco que eso no ocurra. La Playa N. Sanity es donde comienza la aventura de Crash y donde la retomamos en Crash 4, pero las cosas han cambiado desde la primera vez que la vimos hace tantos años. En Crash 4, veréis esos cambios en el juego, y podréis apreciar nuestro estilo artístico.</p>
        </div>
      </div>
      <div className='texto_carousel'>
        <h1>Capturas de pantalla</h1>
      </div>
      <div className='carousel'>
        <Carousel />
      </div>
    </>
  )
}

export default DetallesJuego