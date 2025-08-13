import React from 'react'
import "./PoolHouse.css"
import Card from '../Card/Card'
import poolh1 from '../../assets/poolh1.jpg';
import poolh2 from '../../assets/poolh2.jpg';
import poolh3 from '../../assets/poolh3.jpg';
import poolh4 from '../../assets/poolh4.jpg';
import poolhouse from '../../assets/poolhouse.jpg';
import poolhouse1 from '../../assets/poolhouse2.jpg';
import poolhouse2 from '../../assets/room.jpg';
import poolhouse3 from '../../assets/room2.jpg';
import huthouse from '../../assets/huthouse.jpg';
import huthouse1 from '../../assets/huthouse1.jpg';
import huthouse2 from '../../assets/huthouse2.jpg';
import huthouse3 from '../../assets/huthouse4.jpg';
import fhouse from '../../assets/fhouse.jpg';
import fhouse1 from '../../assets/fhouse1.jpg';
import fhouse2 from '../../assets/fhouse2.jpg';
import fhouse3 from '../../assets/fhouse3.jpg';
import farmhouse from '../../assets/farmhouse2.jpg';
import farmhouse1 from '../../assets/farmhouse1.jpg';
import farmhouse2 from '../../assets/farmhouse.jpg';
import farmhouse3 from '../../assets/farmhousepool.jpg';
function PoolHouse() {
  return (
    <div id="poolhouse">
      <Card image1={poolh1} image2={poolh2} image3={poolh3} image4={poolh4} title="Pool House in Kerala" price="1,20,000/Month" />
      <Card image1={poolhouse} image2={poolhouse1} image3={poolhouse2} image4={poolhouse3} title="Pool House in Goa" price="2,00,000/Month" />
      <Card image1={huthouse} image2={huthouse1} image3={huthouse2} image4={huthouse3} title="Hut House in Masoorie" price="30,000/Month" />
      <Card image1={fhouse} image2={fhouse1} image3={fhouse2} image4={fhouse3} title="Farmhouse in Bhopal" price="1,50,000/Month" />
      <Card image1={farmhouse} image2={farmhouse1} image3={farmhouse2} image4={farmhouse3} title="Farmhouse in Lonavala" price="1,00,000/Month" />
    </div>
  )
}

export default PoolHouse
