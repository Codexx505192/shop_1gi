import React, { Component } from 'react'

export class Item extends Component {
  render() {
    return (
      <div className='item'>
        <div className="item_top">
           <img src={"./img/" + this.props.item.img} />
        </div>

        <div className="item_bottom">
        <p className='txt'>{this.props.item.title}</p>
         <p className="txt2">{this.props.item.price} P</p>

         <button className="add-to-card">
           +
        </button> 
        </div>
      </div>
    )
  }
}

export default Item