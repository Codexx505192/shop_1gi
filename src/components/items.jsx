import React, { Component } from 'react'
import Item from './item'

export class Items extends Component {
  render() {
    return (
      <div className="container">
        <div className="shop_grid">
        {this.props.items.map(el => (
          <Item key={el.id}  item={el}/>
        ))}
       </div>
       
      </div>
    )
  }
}

export default Items

