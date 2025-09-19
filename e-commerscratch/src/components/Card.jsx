import 'bootstrap/dist/css/bootstrap.min.css';
import { CartContext } from '../Context/CartContext';
import { useContext } from 'react';
const Card = ({ product, onAddToCart}) => {
  const { thumbnail, title, price } = product;
  // let { addProductToCart} = useContext(CartContext);

  

  return (
    <div className="card m-2" style={{ width: '18rem' }}>
      <img
        src={thumbnail}
        alt={title || 'Product image'}
        className="card-img-top"
      />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">Price: ₹{Number(price).toFixed(2)}</p>
        <button className="btn btn-primary" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card;