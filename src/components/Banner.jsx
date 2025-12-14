import '../styles/Banner.css'
import BannerImage from '/Proyectos/catalogo-videojuegos-react/public/assets/banner_2.png'
import LogoGameLandZone from '../images/logo_gamelandzone_4.png'

function Banner(){
    return(
        <>        
            <div className='banner_container'>         
                <section>
                    <img src={ BannerImage } alt='Banner principal de la pagina' />
                </section>      
                <div className='contenedor_logo'>
                    <img src={ LogoGameLandZone } alt='Logo de GameLandZone' />
                </div>
            </div>
        </>
    )
}

export default Banner