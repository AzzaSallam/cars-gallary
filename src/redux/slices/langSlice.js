import { createSlice } from "@reduxjs/toolkit";


const savedLang = localStorage.getItem('lang') || 'en' ;
const initialState = {
    lang : savedLang ,
    dir : savedLang === 'ar' ? 'rtl' : 'ltr' 
};

const langSlice = createSlice({
    name : "langSlice" ,
    initialState ,
    reducers:{
        setLanguage : (state , action) =>{
            state.lang = action.payload ,
            state.dir = action.payload
            localStorage.setItem('lang' , action.payload);
        }
    }
});

export const {setLanguage} = langSlice.actions;
export default langSlice.reducer ;