import React, { Fragment } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../resources/apel-cute.png'

const NavigationBar = () => {
   return (
      <Fragment>
       <div className="d-flex flex-column flex-md-row align-items-center px-3 py-2 px-md-4 mb-3 bg-white border-bottom shadow-sm">
            <NavLink to="/" exact className="navbar-brand mr-0 mr-md-auto text-center">
               <img src={logo} width="48" height="48" alt="" loading="lazy" className="d-inline-block align-top"/>
               <h5 className="my-0 mr-md-auto font-weight-bold text-dark">Tool Ujian</h5>
            </NavLink>
         <nav className="my-2 my-md-0 mr-md-3">
           <NavLink to="/" exact className="px-2 mx-1 btn btn-sm btn-outline-primary">Beranda</NavLink>
           <NavLink to="/about" className="px-2 mx-1 btn btn-sm btn-outline-success">Lapor Masalah</NavLink>
           <a href="https://walidsj.github.io/toolujian" className="px-2 mx-1 btn btn-sm btn-outline-warning" target="_blank" rel="noreferrer">Versi Lama</a>
         </nav>
{/*          
         <a href="https://api.whatsapp.com/send?phone=6285157626557&amp;text=halo%2C%20walid!%0A%0A_-weblju_" className="btn btn-sm btn-outline-success">LAPORKAN
            MASALAH</a> */}
       </div>
      </Fragment>
   )
}

export default NavigationBar
