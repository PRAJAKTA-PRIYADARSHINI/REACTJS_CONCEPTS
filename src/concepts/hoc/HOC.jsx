import React from 'react'
import Bike from './Bike'
import Petrolpump from './Petrolpump'

const HOC = () => {
  return (
    <div>
        <Petrolpump><Bike name="H2R"/></Petrolpump>
        {/* petrol pump is a higher order component */}
        <Petrolpump><Bike name="splender"/></Petrolpump>
        <Bike name="splender"/>
    </div>
  )
}

export default HOC