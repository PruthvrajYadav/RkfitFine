import { configureStore } from '@reduxjs/toolkit'
import userSlice from '../slice/userSlice'
import productSlice from '../slice/productSlice'
import bookingslice from '../slice/bookingSlice'



const store = configureStore({
    reducer:{
        user:userSlice,
      product:productSlice,
      booking:bookingslice
 
    },
    devTools:true
})
  
export default store