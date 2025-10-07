import { Button, Col, Container, Image, Row } from "react-bootstrap"
import { useDispatch } from "react-redux"
import { addToCart } from "../redux/productSlice"

const Products = ({productsItems}) =>{

    const dispatch = useDispatch()

const addingProduct = (pdt) =>{

    dispatch(addToCart(pdt))

}
    





    return(
        <>
        <h3 className="py-5 my-3 text-center">Our Products</h3>

        <Container>
            <Row className="justify-content-between">

                {productsItems.map((pdt,id)=>{
                    return(
                <Col xs={12} sm={6} md={4} lg={3} className="my-3" key={id}>
                    <Image src={pdt.image} className="img-fluid border rounded-3"/>
                    <h5 className="my-2">{pdt.name}</h5>
                    <p className="">{pdt.price}</p>

                    <Button className="bg-black text-white border-0 rounded-pill mb-4 fs-small fw-lighter" onClick={()=>addingProduct(pdt)}>Add To cart</Button>

                </Col>
                    )
                })}



                <Col>
                </Col>
            </Row>



        </Container>
        </>
    )
}


export default Products