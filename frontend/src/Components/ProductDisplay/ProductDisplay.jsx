import React, { useContext}from 'react'
import './ProductDisplay.css'
import start_icon from '../Assets/star_icon.png'
import { ShopContext } from '../../Context/ShopContext';


const ProductDisplay = (props) => {
    const {product} = props;
    const {addToCart} = useContext(ShopContext);

  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-img">
            <img className='productdisplay-main' src={product.image} alt="" />
            </div>

        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="productdisplay-right-star">
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <p>(23)</p>
            </div>
            <div className="productdisplay-right-prices">
                <div className="productdisplay-right-price-old">${product.old_price}</div>
                <div className="productdisplay-right-price-new">${product.new_price}</div>
            </div>
            <div className="productdisplay-description">
            Hemos diseñado esta chaqueta de fútbol ESSENTIAL 
            para protegerte del frío en los desplazamientos,
             entrenamientos o calentamiento, con cuello alto y corte ceñido.
            </div>
            <div className="productdisplay-rightsize">
                <h1>Select size</h1>
                <div className="productdisplay-rightsizes">
                    <div>XS</div>
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(product.id)}}>ADD TO THE CART</button>
            <p className='productdisplay-rightcategory'><span>Category : </span>Women, T-shirt, Crop Top</p>
            <p className='productdisplay-rightcategory'><span>Tags : </span>Modern, Latest</p>
        </div>
    </div>
  )
}

export default ProductDisplay