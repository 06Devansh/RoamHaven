import React from 'react'
import "./TentHouse.css"
import Card from '../Card/Card'
import tenth1 from '../../assets/tenth1.jpg';
import tenth2 from '../../assets/tenth2.jpg';
import tenth3 from '../../assets/tenth3.jpg';
import tenth4 from '../../assets/tenth4.jpg';
import tent1 from '../../assets/tent4.jpg';
import tent2 from '../../assets/tent.jpg';
import tent3 from '../../assets/tent2.jpg';
import tent4 from '../../assets/tent3.jpg';
function TentHouse() {
  return (
    <div id = "tenthouse">
      <Card image1={tent4} image2={tent1} image3={tent3} image4={tent2} title="Tent House in Rishikesh" price="15,000/Month" />
      <Card image1={tenth1} image2={tenth2} image3={tenth3} image4={tenth4} title="Tent House in Jammu" price="20,000/Month" /> 
    </div>
  )
}

export default TentHouse
