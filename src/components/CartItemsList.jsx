
import React from 'react'
import { Col, Row, Container, Table, Button, Image } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import './cartitems.css'

const CartItemsList = () => {


  const cartList = useSelector(state=>state.data.cartProducts)

  console.log(cartList)


  return (
    <>
      <Container>
        <h3 className='m-3'>Cart Items</h3>
        <Row>
          <Col>
          <Table responsive="sm">
        <thead>
          <tr>
            <th>id</th>
            <th>Product name</th>
            <th>Product image</th>
            <th>Product Price</th>
            <th>Quantity</th>
            <th>Remove</th>
            
          </tr>
        </thead>
       <tbody>
    {cartList.map((eachPdt, id) => (
      <tr key={id}>
        <td>{eachPdt.id}</td>
        <td>{eachPdt.name}</td>
        <td><Image src={eachPdt.image} width="100" className='border rounded-3'/></td>
        <td>{eachPdt.price}</td>
        <td>{eachPdt.quantity}</td>
        <td><Button className='buttonStyle'>Remove</Button></td>
      </tr>
    ))}
  </tbody>
      </Table>
          </Col>

        </Row>

      </Container>
    </>
  )
}

export default CartItemsList
