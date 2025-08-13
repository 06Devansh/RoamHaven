import React from 'react'
import "./Houses.css"
import Card from '../Card/Card'
import house from '../../assets/house.jpg'; // Adjust the path as necessary
import house2 from '../../assets/houseliving.jpg'; // Adjust the path as necessary
import house3 from '../../assets/housekichen.jpg'; // Adjust the path as necessary
import house4 from '../../assets/houseroom.jpg';
import mountain from '../../assets/mountain.avif';
import mountain1 from '../../assets/mountain1.avif';
import mountain2 from '../../assets/mountain2.avif';
import mountain3 from '../../assets/mountain5.jpg';
import old from '../../assets/old.avif';
import old1 from '../../assets/old1.avif';
import old2 from '../../assets/old2.avif';
import old3  from '../../assets/old3.avif';
import poolhouse from '../../assets/poolhouse.jpg';
import poolhouse1 from '../../assets/poolhouse2.jpg';
import poolhouse2 from '../../assets/room.jpg';
import poolhouse3 from '../../assets/room2.jpg';
import ski from '../../assets/ski.avif';
import ski1 from '../../assets/ski3.jpg';
import ski2 from '../../assets/ski4.jpg';
import ski3 from '../../assets/ski5.jpg';
function Houses() {
  return (
    <div id='houses'>
      <Card image1={house} image2={house2} image3={house3} image4={house4} title="2BHK villa in Mumbai" price="80,000/Month" />
      <Card image1={mountain3} image2={mountain1} image3={mountain2} image4={mountain} title="Villa in Manali" price="50,000/Month" />
      <Card image1={old} image2={old1} image3={old2} image4={old3} title="House in Udaipur" price="20,000/Month" />
      <Card image1={poolhouse} image2={poolhouse1} image3={poolhouse2} image4={poolhouse3} title="Pool House in Goa" price="2,00,000/Month" />
      <Card image1={ski} image2={ski1} image3={ski2} image4={ski3} title="Ski House in Shimla" price="50,000/Month" />
    </div>
  )
}

export default Houses
