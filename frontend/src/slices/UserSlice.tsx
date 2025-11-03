import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    data : [] ,
    name : ""
}

const userSlice = createSlice({
    name : "user" ,
    initialState ,
     reducers :{
        loadUser:(state,action)=>{
            state.data = action.payload 
        }
     } 

})

export const {loadUser} = userSlice.actions ;
export default userSlice.reducer ;