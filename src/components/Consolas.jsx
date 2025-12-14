import '../styles/Consolas.css'
import LogoPc from '../images/logo-pc.png'
import LogoXbox from '../images/logo-xbox.png'
import LogoPlayStation from '../images/logo-playstation.png'
import LogoNintendo from '../images/logo-nintendo.png'

function Consolas() {
  return (
    <>
        <div className='contenedor_titulo'>
            <span className='titulo'>FILTRAR POR PLATAFORMA:</span>
        </div>
        <div className='contenedor_consolas'>
            <a className='enlace_pc' href="">
                <img className='logo_pc' src={LogoPc} alt='Logotipo de Playstation' />
            </a>
            <a className='enlace_xbox' href="">
                <img className='logo_xbox' src={LogoXbox} alt='Logotipo de Xbox' />
            </a>
            <a className='enlace_playstation' href="">
                <img className='logo_playstation' src={LogoPlayStation} alt='Logotipo de Playstation' />
            </a>
            <a className='enlace_nintendo' href="">
                <img className='logo_nintendo' src={LogoNintendo} alt='Logotipo de Playstation' />
            </a>        
        </div>
    </>
  )
}

export default Consolas