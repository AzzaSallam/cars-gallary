
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';

import Home from './pages/Home';
import Layout from './components/Layout';

import './App.css'

function App() {

  const {lang , dir} = useSelector(state => state.language);
  const {i18n , t} = useTranslation();
  


  useEffect(()=>{
    i18n.changeLanguage(lang) ;
    document.documentElement.dir = dir;
  } , [i18n , lang ,dir])


  return (
    <div dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App
