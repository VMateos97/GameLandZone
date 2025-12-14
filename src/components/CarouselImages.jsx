import Carousel from 'react-bootstrap/Carousel'
import '../styles/CarouselImages.css'

function CarouselImages() {
    return (
        <>
            <div className='carousel_container'>
                <Carousel>
                    <Carousel.Item>
                        <img className='image' src="../assets/crash4images/crash01.jpg" alt="" />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img className='image' src="../assets/crash4images/crash02.jpg" alt="" />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img className='image' src="../assets/crash4images/crash03.jpg" alt="" />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img className='image' src="../assets/crash4images/crash04.jpg" alt="" />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img className='image' src="../assets/crash4images/crash05.jpg" alt="" />
                    </Carousel.Item>
                </Carousel>
            </div>
        </>
    )
}

export default CarouselImages