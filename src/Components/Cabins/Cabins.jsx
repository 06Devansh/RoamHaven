import React from 'react'
import "./Cabins.css"
import Card from '../Card/Card'
import hut from '../../assets/hut1.avif'; 
import hut1 from '../../assets/hut2.avif';
import hut2 from '../../assets/hut3.avif';// Adjust the path as necessary
import hut3 from '../../assets/hut4.jpg';
import huthouse from '../../assets/huthouse.jpg';
import huthouse1 from '../../assets/huthouse1.jpg';
import huthouse2 from '../../assets/huthouse2.jpg';
import huthouse3 from '../../assets/huthouse4.jpg';
import ski from '../../assets/ski.avif';
import ski1 from '../../assets/ski3.jpg';
import ski2 from '../../assets/ski4.jpg';
import ski3 from '../../assets/ski5.jpg';
function Cabins() {
  return (
    <div id="cabins">
      <Card image1={hut3} image2={hut1} image3={hut2} image4={hut} title="Hut in Kutch" price="20,000/Month" />
      <Card image1={huthouse} image2={huthouse1} image3={huthouse2} image4={huthouse3} title="Hut House in Masoorie" price="30,000/Month" />
      <Card image1={ski} image2={ski1} image3={ski2} image4={ski3} title="Ski House in Shimla" price="50,000/Month" />
    </div>
  )
}

export default Cabins
