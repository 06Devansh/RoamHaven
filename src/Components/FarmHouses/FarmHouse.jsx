import React from 'react'
import "./FarmHouse.css"
import Card from '../Card/Card'
import farmhouse from '../../assets/farmhouse2.jpg';
import farmhouse1 from '../../assets/farmhouse1.jpg';
import farmhouse2 from '../../assets/farmhouse.jpg';
import farmhouse3 from '../../assets/farmhousepool.jpg'; // Adjust the path as necessary
import fhouse from '../../assets/fhouse.jpg';
import fhouse1 from '../../assets/fhouse1.jpg';
import fhouse2 from '../../assets/fhouse2.jpg';
import fhouse3 from '../../assets/fhouse3.jpg';
function FarmHouse() {
  return (
    <div id='farmhouse'>
      <Card image1={farmhouse} image2={farmhouse1} image3={farmhouse2} image4={farmhouse3} title="Farmhouse in Lonavala" price="1,00,000/Month" />
      <Card image1={fhouse1} image2={fhouse2} image3={fhouse3} image4={fhouse} title="Farmhouse in Bhopal" price="1,50,000/Month" />
    </div>
  )
}

export default FarmHouse
