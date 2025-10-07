import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import './header.css'
import { HiMiniShoppingBag } from 'react-icons/hi2';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {

  const cartProducts = useSelector((state)=>state.data.cartProducts)




  return (
    <>
    <Navbar collapseOnSelect expand="lg" className="headerBG p-2 text-white">
      <Container>
        <Navbar.Brand href="#home" className='text-white fw-bold'>DelightBakers</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as ={Link} to="/about" className='text-white'>About</Nav.Link>
            <Nav.Link as={Link} to="/products" className='text-white'>Products</Nav.Link>
         
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cartitemslist" className='text-white fs-3'><HiMiniShoppingBag /><sup><span className="cartCount">{cartProducts.length}</span></sup></Nav.Link>
          
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
      
    </>
  )
}

export default Header
