import { configureStore } from "@reduxjs/toolkit";
import productSliceReducer from './productSlice'



const store = configureStore({
    reducer:{
        data:productSliceReducer
        
    }
})


export default store