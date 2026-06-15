import React, { useState } from 'react'
import './App.css'
import Header from "./components/header";
import { Items } from './components/items';

class App extends React.Component{
constructor(props){
  super(props)
  this.state = {
    items: [
      {
        id: 1,
        title: `
        Детский шампунь-
        гель, мегамонстры,
        650 мл
        `,
        img: "shampo.png",
        desc: "",
        category: "",
        price: "79"
      },
      {
        id: 2,
        title: `
        Clear Men Shampoo 3in1 Active
         Fresh 600ml
        `,
        img: "clear.png",
        desc: "",
        category: "",
        price: "85"
      },
      {
        id: 3,
        title: `
        Palmolive Naturals Hair 
        Shampoo Active Nourishment 
        With Natural Aloe Vera Extract
        `,
        img: "palmolive.png",
        desc: "",
        category: "",
        price: "80"
      },
      {
        id: 4,
        title: `
        Natures Organics Daily
        Balance Apple Fresh Fruits
        Shampoo 500mL
        `,
        img: "fruits.png",
        desc: "",
        category: "",
        price: "30"
      },
      {
        id: 5,
        title: `
        Shampoo 3 en 1 Avengers 300 ml
        `,
        img: "iron.png",
        desc: "",
        category: "",
        price: "40"
      },
      {
        id: 6,
        title: `
        Nivea Hair Milk Shampoo Normal Hair
        250ml
        `,
        img: "nivea2.png",
        desc: "",
        category: "",
        price: "30"
      },
    ]
  }
}

render(){
    return (
   <main>
    <section>
      <div className='container'>
          <Header/>

          <div className="banner">
            <img src="./img/bnr.png" alt="" className='bnr'/>
            <img src="./img/dst.png" alt="" className='bnr2'/>
          </div>
      </div>
    </section>
      
    <Items items={this.state.items}/>

    <section>
      <div className="container">
        <div className="shop_block">
           <div className="shop_grid">

           </div>

        </div>
        
      </div>
    </section>

    
   </main>
  );
}
}

export default App;
