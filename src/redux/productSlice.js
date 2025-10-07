import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartProducts: JSON.parse(localStorage.getItem('cartProducts'))||[],
    loading:false,
    error:null
}


const productSlice = createSlice({
    name:'productSlice',
    initialState,
    reducers:{
        addToCart : (state,action) =>{

            const findIndexofProduct = state.cartProducts.findIndex((item)=>(
                item.id === action.payload.id

            ))


            if(findIndexofProduct === -1){
                state.cartProducts.push({...action.payload, quantity:1});
            }
            else{
                state.cartProducts[findIndexofProduct].quantity++
            }





            localStorage.setItem('cartProducts', JSON.stringify(state.cartProducts))

            

            // state.cartProducts = action.payload
            // localStorage.setItem('cartProducts', JSON.stringify(state.cartProducts))
            // console.log(state.cartProducts)

        }
    }
})

export const {addToCart} = productSlice.actions;
 export default productSlice.reducer;

