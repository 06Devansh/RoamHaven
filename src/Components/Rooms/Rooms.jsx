import React from 'react'
import "./Rooms.css"
import Card from '../Card/Card'
import roomh1 from '../../assets/roomhouse1.avif';
import roomh2 from '../../assets/roomhouse.avif';
import roomh3 from '../../assets/roomhouse2.avif';
import roomh4 from '../../assets/roomnew.avif';
import room1 from '../../assets/room.jpg';
import room2 from '../../assets/room1.jpg';
import room3 from '../../assets/room2.jpg';
import room4 from '../../assets/roomnew3.avif';
function Rooms() {
  return (
    <div id = "rooms">
      <Card image1={roomh1} image2={roomh2} image3={roomh3} image4={roomh4} title="Room House in Shimla" price="25,000/Month" />
      <Card image1={room1} image2={room2} image3={room3} image4={room4} title="Room House in Pune" price="40,000/Month" />
    </div>
  )
}

export default Rooms
