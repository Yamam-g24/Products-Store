import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path='/signup' element={<Signup/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/' element={<Products/>}></Route>
          <Route path='/products/:id' element={<ProductDetails/>}></Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App