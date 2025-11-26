import { createAsyncThunk } from '@reduxjs/toolkit';
import { APIClient } from "../../axios/APIClient"

export const getCategory = createAsyncThunk(
	"fetch/category",
	async (_, {rejectWithValue}) => {
		try{
        const res = await APIClient.get("/products/category-list")
				return res.data
		} catch(error) {
			return rejectWithValue (error.message || "not found")
		}
	}
)


export const getProducts = createAsyncThunk(
	"fetch/products",
	async (_, {rejectWithValue}) => {
		try{
        const res = await APIClient.get("/products")
				
				return res.data.products;
		} catch(error) {
			return rejectWithValue (error.message || "not found")
		}
	}
)