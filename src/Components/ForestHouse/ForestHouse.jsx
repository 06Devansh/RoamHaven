import React from 'react'
import './ForestHouse.css'
import Card from '../Card/Card'
import forest1 from '../../assets/forest1.jpg';
import forest2 from '../../assets/forest2.jpg';
import forest3 from '../../assets/forest3.jpg';
import forest4 from '../../assets/forest4.jpg';
function ForestHouse() {
  return (
    <div id="forest">
    <Card image1={forest1} image2={forest2} image3={forest3} image4={forest4} title="Forest House in Uttarakhand" price="50,000/Month" />
    </div>
  )
}

export default ForestHouse
