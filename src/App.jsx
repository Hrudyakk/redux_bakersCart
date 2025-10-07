import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Products from './components/Products';

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import About from './components/About';
import CartItemsList from './components/CartItemsList';

const App = () => {

  const productsItems = [
    {
    id:'01',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-02_grande.jpg?v=1616512753',
    name:'Brownies',
    price:'₹299'
  },
      {
        id:'02',
    image:'https://theobroma.in/cdn/shop/collections/Whole_Wheat_Sourdough_Loaf_Low_Res_grande.jpg?v=1674225210',
    name:'Breads',
    price:'₹199'
  },
  {
    id:'03',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-06_grande.jpg?v=1616513073',
    name:'Pastries',
    price:'₹349'
  },
    {
      id:'04',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-05_grande.jpg?v=1647258986',
    name:'Cookies',
    price:'₹150'
  },
      {
        id:'05',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-10_grande.jpg?v=1616513406',
    name:'Sandwitches',
    price:'₹250'
  },
        {
          id:'06',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-01_grande.jpg?v=1711720002',
    name:'Cakes',
    price:'₹750'
  },
         {
          id:'07',
    image:'https://theobroma.in/cdn/shop/collections/Delicacies-11_grande.jpg?v=1672891335',
    name:'Beverages',
    price:'₹90'
  },
         {
          id:'08',
    image:'https://theobroma.in/cdn/shop/collections/Premium_Gift_Bag_grande.jpg?v=1677822386',
    name:'Gifting',
    price:'₹690'
  }

]






  return (
    <>
    <Router>
        <Header />
      <Routes>
       
  <Route path='/products' element={<Products productsItems = {productsItems} />}/>
  <Route path='/about' element={<About />} />  
  <Route path='/cartitemslist' element={<CartItemsList />} /> 

   
       
      </Routes>
    </Router>
    
    
      
    </>
  )
}

export default App
