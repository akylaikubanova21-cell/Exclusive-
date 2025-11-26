import { createSlice } from '@reduxjs/toolkit';

const wishSlise = createSlice({
	name: "wishlist",
	initialState:{
		items:[]
	},
	reducers:{
		addWish: (state, action) => {
			console.log(action);
			
			state.items.push(action.payload)
		}
	}
})

export const {addWish} = wishSlise.actions;
export default wishSlise.reducer