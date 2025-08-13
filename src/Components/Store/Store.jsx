import React from 'react'
import "./Store.css"
import Card from '../Card/Card'
import store1 from '../../assets/store1.jpg';
import store2 from '../../assets/store2.jpg';
import store3 from '../../assets/store3.jpg';
import store4 from '../../assets/store4.jpg';
function Store() {
  return (
    <div id="store">
      <Card image1={store1} image2={store2} image3={store3} image4={store4} title="Shop in Delhi" price="30,000/Month" />
    </div>
  )
}

export default Store
