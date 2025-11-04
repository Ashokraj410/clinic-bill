import { configureStore } from '@reduxjs/toolkit'



export const Store =configureStore(() => {
  return({
    reducer:{
      auth:AuthReducer,
    }
  })

}
)