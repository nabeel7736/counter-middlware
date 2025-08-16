import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './counterSlice'
import logger from "./logger";



const store =configureStore({
    reducer:{
        counter: counterReducer,
    },
    middleware: (getdefaultMiddleware)=>
        getdefaultMiddleware().concat(logger),
        devTools: true,
})
export default store