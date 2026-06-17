import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

const Home = () => {
  const [loggedInUser, setLoggedInUser] = useState('');
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedInUser(localStorage.getItem('loggedInUser'));
    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');

    handleSuccess('Logged out successfully!');

    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const fetchProducts = async () => {
    try {
      const url = 'http://localhost:8080/products';

      const response = await fetch(url, {
        headers: {
          Authorization: localStorage.getItem('token'),
        },
      });

      const result = await response.json();

      console.log(result);
      setProducts(result);
    } catch (err) {
      handleError(err.message);
    }
  };

  return (
    <div>
      <h1>Welcome, {loggedInUser}! 👋</h1>

      <button onClick={handleLogout}>Logout</button>

      <h2>Products</h2>

      <div>
        {products.length > 0 ? (
          products.map((item) => (
            <ul key={item._id}>
              <li>
                {item.name} : ₹{item.price}
              </li>
            </ul>
          ))
        ) : (
          <p>No Products Found</p>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Home;