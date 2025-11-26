import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import wishImage from "../../assets/svg/wishlist.svg"
import { useSelector } from 'react-redux'

function Header() {
  const {items} = useSelector((state)=> state.wishlist)
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">Excl<span>usive</span></div>

        <nav className="nav">
          <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/sainup">Sain Up</Link>
        </nav>

        <div className="icons">
          <Link to="/wishlist">
          <img src={wishImage} alt="" />
          <p>{items.length}</p>
          </Link>
          <img src="../../../src/assets/Cart1 with buy.svg" alt="" />
          <img src="../../../src/assets/user.svg" alt="" />
        </div>
      </div>
    </header>
  )
}

export default Header