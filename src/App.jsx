import { Routes, Route } from 'react-router'
import { PublicLayout } from './public/layouts/PublicLayout'
import { HomePage } from './public/pages/HomePage'
import { LoginPage } from './public/pages/LoginPage'
import { ProductsPage } from './public/pages/ProductsPage'
import { FeaturedPage } from './public/pages/FeaturedPage'
import { OffersPage } from './public/pages/OffersPage'
import { PrivateLayout } from './private/layouts/PrivateLayout'
import { DashboardPage } from './private/pages/DashboardPage'
import { ProfilePage } from './private/pages/ProfilePage'
import { RegistroPage } from './public/pages/RegistroPage'

import './App.css'




function App() {


  return (
    <>
      <Routes>

        {/* === ZONA PÚBLICA === */}
        <Route element={<PublicLayout />} >

          <Route path='/' element={<HomePage />} />
          <Route path='/index' element={<HomePage />} />


          <Route path='/registro' element={<RegistroPage/>} />


          <Route path='/login' element={<LoginPage />} />
        

          <Route path='/productos' element={<ProductsPage />}>

            <Route path='tendencias' element={<FeaturedPage />} />

            <Route path='ofertas' element={<OffersPage />} />

          </Route>

        </Route>

        {/* === ZONA PRIVADA === */}
        <Route element={<PrivateLayout />} >

          <Route path='/dashboard' element={<DashboardPage />} />


          <Route path='/perfil' element={<ProfilePage />} />

        </Route>

      </Routes>
    </>
  )
}

export default App
