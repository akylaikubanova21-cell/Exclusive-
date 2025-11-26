import React, {useState, useEffect} from 'react'
import Banner from '../../components/Banner/Banner'
import Produclist from '../../components/Produclist/Produclist'
import { APIClient } from '../../axios/APIClient'
import { useSelector, useDispatch } from 'react-redux'
import { getProducts } from '../../Redux/Thunk/Thunk'


function Home() {

	const {items, loading, error} = useSelector((state)=> state.product)
	const dispatch = useDispatch()
	
	useEffect(()=> {
		dispatch(getProducts())
	},[])

 console.log(items);

	
	
	return (
		<div> 
			<Banner/>
			<Produclist list={items}/>

		</div>
	)
}

export default Home
