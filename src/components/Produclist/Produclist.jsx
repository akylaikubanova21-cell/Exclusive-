import React from 'react'
import Card from '../Card/Card'
import "./list.css"

function Produclist({list}) {
	return (
		<div className='list'>
			{
				list.map((item)=>(

					<Card key={item.id} data={item}/>
				))
			}
		</div>
	)
}

export default Produclist
