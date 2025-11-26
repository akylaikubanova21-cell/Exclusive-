import React, {useEffect} from 'react'
import "./Banner.css"
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import phone from "../../assets/image/phone.png"
import { useSelector, useDispatch } from 'react-redux';
import { getCategory } from '../../Redux/Thunk/Thunk';

function Banner() {
  const {list, loading, error} = useSelector((state)=> state.category)
  const dispatch = useDispatch()



  useEffect(()=>{
    dispatch(getCategory())
  },[])

  console.log(list);
  

	return (
		<div className='banner'>
			<div className='sidebar'>
				<ul>
         {
          list.map((item,index)=> (
            <li key={index}>{item}</li>
          ))
         }
				</ul>
			</div>
			<div className='carousel'>
				<Carousel>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="First slide" /> */}
				<img src={phone} alt="" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Second slide" /> */}
						<img src={phone} alt="" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Third slide" /> */}
						<img src={phone} alt="" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
			</div>
		</div>
	)
}

export default Banner
