import {configureStore} from "@reduxjs/toolkit"
import countReducer from "./Slice/countSlice"
import categoryReduser from "./Slice/categorySlise"
import productsReduser from "./Slice/productsSlise"
import wishReducer from './Slice/withSlise'


const myStore = configureStore({
	reducer:{
		count: countReducer,
		category: categoryReduser,
		product: productsReduser,
		wishlist: wishReducer,
	},

	
})

export default myStore