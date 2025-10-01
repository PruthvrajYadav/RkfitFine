import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const url = "localhost:5000/api/product/"

export const getProduct = createAsyncThunk("product,getProduct", async () => {
    try {
        const { data } = await axios.get(url)
        return data.data
    } catch (error) {
        return error.message
    }
})

const productSlice = createSlice({
    name: "product",
    initialState: {
        data: [],
        errorMessage: ""
    },
    extraReducers: (builder) => {
        builder.addCase(getProduct.rejected, (state, { payload }) => {
            state.errorMessage = payload
        })
            .addCase(getProduct.fulfilled, (state, { payload }) => {
                state.data = payload
            })
    }
})

export default productSlice.reducer