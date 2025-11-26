import React from 'react'
import  {useSelector, useDispatch} from "react-redux"
import { addTimer, decrement } from '../../Redux/Slice/countSlice'

function Contact() {
	const {timer} = useSelector((state)=> state.count)
	const dispatch = useDispatch()
	console.log(timer);
	
	return (
		<div>
			Contact
			<h4>{timer}</h4>
			<button onClick={()=>dispatch(addTimer())}>+</button>
			<button onClick={()=>dispatch(decrement())}>-</button>
		</div>
	)
}

export default Contact
