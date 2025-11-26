import React from 'react'
import "./Card.css"
import havic from "../../assets/image/havic.png"
import wishImage from "../../assets/svg/wishlist.svg"
import { useDispatch } from 'react-redux'
import { addWish } from '../../Redux/Slice/withSlise'



function Card({data}) {
	const dispatch = useDispatch()
	return (
		<div className='card'>
			<div className='card-image'>
				<img className='card-item-image' src={data.thumbnail} alt="" />
				<div className='discount'>-40%</div>
				<div className='icons'>
					<img onClick={()=> dispatch(addWish(data))} src={wishImage} alt="" />
					<img src="" alt="" />
				</div>
				<button className='card-btn'>Add To Card</button>
			</div>
			<div className='card-content'>
         <h3>{data.title}</h3>
				 <div className='prices'>
					<p className='new-price'></p>
					<p className='olf-ptice'></p>
				 </div>
				 <div className='rating'></div>
			</div>
		</div>
	)
}

export default Card
