import {useState, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {getProducts} from '../services/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../Components/Loading';
import { useAuth } from '../context/AuthContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { token } = useAuth();

    useEffect(() => {
     if(!token){
        navigate('/login')
      };
    },[token, navigate]);
    useEffect(() => {
      const fetchProducts = async () => {
        try {
          const data = await getProducts();
          setProducts(data);
        } catch (error) {
          setError("failed to load products, please try again");
        } finally {
          setLoading(false);
        }
      };
      if(token)  fetchProducts();      
    }, [token]);

    if (loading) return <Loading />;
    if (error) return (
      <div className="text-center text-red-500 mt-40 font-bold">
        Something Went Wrong!<br></br>
        {error}<br></br>
        <button
          className="mx-auto mt-5 bg-gray-300 hover:bg-gray-400 text-black font-medium py-2 px-5 rounded text-sm hover:scale-105"
          onClick={() => window.location.reload()}
        >
          refresh
        </button>
      </div>
    );
    return(
        <>
        <Header/>
        <div className='container mx-auto px-4 py-8'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {products.map((product) => (
                    <div key={product.id}
                     className='w-full h-full border border-gray-200 bg-white rounded-lg shadow-md hover:border-blue-500 hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer'
                     onClick={() => navigate(`/products/${product.id}`)}>
                        <div className='h-48 p-4 flex item-centen justify-center bg-gray-50'>
                            <img
                            src={product.image}
                            alt={product.title}
                            className='h-full w-full object-contain hover:scale-105 transition-transform duration-300'
                            />
                        </div>
                        <div className='p-4 text-center h-40'>
                            <h2 className='text-sm font-semibold text-gray-800'>
                                {product.title}
                            </h2>
                            <p className ='text-lg font-bold text-gray-600 mt-2'>
                                $ {product.price}
                            </p>
                            </div>
                            
                            <button 
                            onClick={() => {
                                navigate(`/products/${product.id}`);
                            }}
                            className='my-3 mx-auto flex w-fit bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded text-sm'>
                                Details
                            </button>

                    </div>
                ))}
            </div>
        </div>
        <Footer/>
        </>
    );
};
export default Products;