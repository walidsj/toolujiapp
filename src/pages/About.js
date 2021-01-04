import React, { Fragment } from 'react'
import { Helmet } from 'react-helmet'
import NavigationBar from '../components/NavigationBar'

const About = () => {
   return (
      <Fragment>
         <Helmet>
            <title>Tentang Developer</title>
         </Helmet>
         <NavigationBar/>
         <h1>About Page</h1>
      </Fragment>
   )
}

export default About
