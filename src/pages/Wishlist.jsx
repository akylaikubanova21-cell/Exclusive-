import React from 'react'
import {useSelector, useDispatch} from "react-redux"

function Wishlist() {
	const {items} = useSelector((state) => state.wishlist)

	console.log(items);
	
	return (
		<div>
			{
				items.map((data)=>(
					<div key={data.id} className='card'>
						<img src={data.thumbnail} alt="" />
					</div>
					
				))
			}
		</div>
	)
}


export default Wishlist
