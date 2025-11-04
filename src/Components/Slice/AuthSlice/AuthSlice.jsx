import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Api from "../../Base/Base_url.jsx";



export const  loginUser= createAsyncThunk(
    "api/loginUser",
    async({username,password},{rejectWithValue})=>{ 
        try{
            const res=await Api.post("api/login",{username,password});
            return res.data;
        }catch(error){
            return rejectWithValue(error.response?.data?.meesage||"something went wrong");
        }
    }
)

const AuthSlice=createSlice({
    name:"Auth",
    initialState:{
        shopLocation:null,
        role:null,
        token:null,
        loading:false,
        error:null,
    },
    reducers:{
        logout:(state)=>{
            state.shopLocation=null;
            state.role=null;
            state.token=null;
            state.loading=false;
            state.error=null;
            localStorage.removeItem("token")   
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(loginUser.pending,(state)=>{
            state.loading=true;
        })
        .addCase(loginUser.fulfilled,(state,action)=>{
            state.loading=false;
            state.shopLocation=action.payload.shopLocation;
            state.role=action.payload.role;
            state.token=action.payload.token;
            localStorage.setItem("token",action.payload.token)
        })
        .addCase(loginUser.rejected,(state,action)=>
        {
            state.loading=false;
            state.error=action.payload;
        })
    }        

})
export const {logout}=AuthSlice.actions;
export default AuthSlice.reducer;