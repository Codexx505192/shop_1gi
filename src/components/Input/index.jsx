import React, { Component } from 'react'

export class Input extends Component {
  render() {
    return (
    <div className="header_input">
        <div className="search_icon">
            <img src="./img/search.png" alt="" />
        </div>
        <input type="text"/>
     </div>
    )
  }
}

export default Input