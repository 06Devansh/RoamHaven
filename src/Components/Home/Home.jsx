import React,{useContext} from 'react'
import "./Home.css"
import Card from '../Card/Card'
import house from '../../assets/house.jpg'; // Adjust the path as necessary
import house2 from '../../assets/houseliving.jpg'; // Adjust the path as necessary
import house3 from '../../assets/housekichen.jpg'; // Adjust the path as necessary
import house4 from '../../assets/houseroom.jpg';
import farmhouse from '../../assets/farmhouse2.jpg';
import farmhouse1 from '../../assets/farmhouse1.jpg';
import farmhouse2 from '../../assets/farmhouse.jpg';
import farmhouse3 from '../../assets/farmhousepool.jpg'; // Adjust the path as necessary
import hut from '../../assets/hut1.avif'; 
import hut1 from '../../assets/hut2.avif';
import hut2 from '../../assets/hut3.avif';// Adjust the path as necessary
import hut3 from '../../assets/hut4.jpg';
import huthouse from '../../assets/huthouse.jpg';
import huthouse1 from '../../assets/huthouse1.jpg';
import huthouse2 from '../../assets/huthouse2.jpg';
import huthouse3 from '../../assets/huthouse4.jpg';
import mountain from '../../assets/mountain.avif';
import mountain1 from '../../assets/mountain1.avif';
import mountain2 from '../../assets/mountain2.avif';
import mountain3 from '../../assets/mountain5.jpg';
import old from '../../assets/old.avif';
import old1 from '../../assets/old1.avif';
import old2 from '../../assets/old2.avif';
import old3  from '../../assets/old3.avif';
import fhouse from '../../assets/fhouse.jpg';
import fhouse1 from '../../assets/fhouse1.jpg';
import fhouse2 from '../../assets/fhouse2.jpg';
import fhouse3 from '../../assets/fhouse3.jpg';
import poolhouse from '../../assets/poolhouse.jpg';
import poolhouse1 from '../../assets/poolhouse2.jpg';
import poolhouse2 from '../../assets/room.jpg';
import poolhouse3 from '../../assets/room2.jpg';
import ski from '../../assets/ski.avif';
import ski1 from '../../assets/ski3.jpg';
import ski2 from '../../assets/ski4.jpg';
import ski3 from '../../assets/ski5.jpg';
import poolh1 from '../../assets/poolh1.jpg';
import poolh2 from '../../assets/poolh2.jpg';
import poolh3 from '../../assets/poolh3.jpg';
import poolh4 from '../../assets/poolh4.jpg';
import tent1 from '../../assets/tent4.jpg';
import tent2 from '../../assets/tent.jpg';
import tent3 from '../../assets/tent2.jpg';
import tent4 from '../../assets/tent3.jpg';
import forest1 from '../../assets/forest1.jpg';
import forest2 from '../../assets/forest2.jpg';
import forest3 from '../../assets/forest3.jpg';
import forest4 from '../../assets/forest4.jpg';
import store1 from '../../assets/store1.jpg';
import store2 from '../../assets/store2.jpg';
import store3 from '../../assets/store3.jpg';
import store4 from '../../assets/store4.jpg';
import tenth1 from '../../assets/tenth1.jpg';
import tenth2 from '../../assets/tenth2.jpg';
import tenth3 from '../../assets/tenth3.jpg';
import tenth4 from '../../assets/tenth4.jpg';
import roomh1 from '../../assets/roomhouse1.avif';
import roomh2 from '../../assets/roomhouse.avif';
import roomh3 from '../../assets/roomhouse2.avif';
import roomh4 from '../../assets/roomnew.avif';
import room1 from '../../assets/room.jpg';
import room2 from '../../assets/room1.jpg';
import room3 from '../../assets/room2.jpg';
import room4 from '../../assets/roomnew3.avif';
import { dataContext } from '../../Context/Usercontext';

function Home() {
  let{title,setTitle,addListing,setaddListing,addImage1,setaddImage1,addImage2,setaddImage2,addImage3,setaddImage3,addImage4,setaddImage4,price,setprice} = useContext(dataContext)
  return (
    <div id ='home'>
      <Card image1={house} image2={house2} image3={house3} image4={house4} title="2BHK villa in Mumbai" price="80,000/Month" />
      <Card image1={farmhouse} image2={farmhouse1} image3={farmhouse2} image4={farmhouse3} title="Farmhouse in Lonavala" price="1,00,000/Month" />
      <Card image1={hut3} image2={hut1} image3={hut2} image4={hut} title="Hut in Kutch" price="20,000/Month" />
      <Card image1={huthouse} image2={huthouse1} image3={huthouse2} image4={huthouse3} title="Hut House in Masoorie" price="30,000/Month" />
      <Card image1={mountain3} image2={mountain1} image3={mountain2} image4={mountain} title="Villa in Manali" price="50,000/Month" />
      <Card image1={old} image2={old1} image3={old2} image4={old3} title="House in Udaipur" price="20,000/Month" />
      <Card image1={fhouse} image2={fhouse1} image3={fhouse3} image4={fhouse2} title="Farmhouse in Bhopal" price="1,50,000/Month" />
      <Card image1={poolhouse} image2={poolhouse1} image3={poolhouse2} image4={poolhouse3} title="Pool House in Goa" price="2,00,000/Month" />
      <Card image1={ski} image2={ski1} image3={ski2} image4={ski3} title="Ski House in Shimla" price="50,000/Month" />
      <Card image1={poolh1} image2={poolh2} image3={poolh3} image4={poolh4} title="Pool House in Kerala" price="1,20,000/Month" />
      <Card image1={tent4} image2={tent1} image3={tent3} image4={tent2} title="Tent House in Rishikesh" price="15,000/Month" />
      <Card image1={forest1} image2={forest2} image3={forest3} image4={forest4} title="Forest House in Uttarakhand" price="50,000/Month" />
      <Card image1={store1} image2={store2} image3={store3} image4={store4} title="Shop in Delhi" price="30,000/Month" />
      <Card image1={tenth1} image2={tenth2} image3={tenth3} image4={tenth4} title="Tent House in Jammu" price="20,000/Month" /> 
      <Card image1={roomh1} image2={roomh2} image3={roomh3} image4={roomh4} title="Room House in Shimla" price="25,000/Month" />
      <Card image1={room1} image2={room2} image3={room3} image4={room4} title="Room House in Pune" price="40,000/Month" />
      {/* {addListing?<Card image1={URL.createObjectURL(addImage1)} image2={URL.createObjectURL(addImage2)} image3={URL.createObjectURL(addImage3)} image4={URL.createObjectURL(addImage4)} title={title} price={price} />:""} */}
      {addListing && addImage1 && addImage2 && addImage3 && addImage4 && 
 (addImage1 instanceof File) && 
 (addImage2 instanceof File) && 
 (addImage3 instanceof File) && 
 (addImage4 instanceof File) ? (
  <Card
    image1={URL.createObjectURL(addImage1)}
    image2={URL.createObjectURL(addImage2)}
    image3={URL.createObjectURL(addImage3)}
    image4={URL.createObjectURL(addImage4)}
    title={title}
    price={price}
  />
) : ""}
    </div>
  )

}

export default Home
