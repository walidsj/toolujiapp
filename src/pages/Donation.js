import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import NavigationBar from '../components/NavigationBar'

const Donation = () => {
   return (
      <Fragment>
         <Helmet>
            <title>Donasi Doa</title>
         </Helmet>
         <NavigationBar/>
         <h1>Donation Page</h1>
      </Fragment>
   )
}

export default Donation
