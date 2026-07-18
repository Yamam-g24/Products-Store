import { useState, useEffect } from "react";
import { useParams} from "react-router-dom";
import { getProductById } from "../services/api";
import Footer from "../components/Footer";
import Headers from "../components/Header";
import Loading from "../components/Loading";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProducts(data);
      } catch (error) {
        setError("failed to load product, please try again");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error)
    return (
   <div className="text-center text-red-500 mt-40 font-bold ">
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
  if (!product)
    return <div>The product you are looking for does not exist.</div>;
  return (
    <>
      <Headers />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8 bg-white shadow-lg rounded-xl p-6">
          <div className="md:w-1/2 flex justify-center">
            <img
              className="max-h-96 object-contain"
              src={product.image}
              alt={product.title}
            />
          </div>
          <div className="md:w-1/2 space-y-4">
            <h1 className="text-2xl font-bold  text-red-800">
              {product.title}
            </h1>
            <p className="text-gray-600 font-bold">
              {" "}
              category: {product.category}
            </p>
            <p className="text-2xl font-bold text-green-600">
              $ {product.price}
            </p>
            <p className="text-gray-700">{product.description}</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default ProductDetails;
