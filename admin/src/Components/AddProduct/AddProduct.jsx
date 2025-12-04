import React, { useState } from 'react';
import './AddProduct.css';
import upload_area from '../../assets/upload_area.svg';

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: "",
    image: "",
    category: "women",
    old_price:"",
    new_price: ""
  });

  const imageHandler = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  const Add_Product = async () => {
    console.log(productDetails);
    let responseData;
    let product = productDetails;

    let formData = new FormData();
    formData.append('product', image);

    await fetch('http://localhost:4000/upload', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    }).then((resp) => resp.json()).then((data) => { responseData = data; });

    if (responseData.success) {
      product.image = responseData.image_url;
      console.log(product);

      await fetch('http://localhost:4000/addproduct', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type':'application/json',
        },
        body: JSON.stringify(product),
      }).then((resp) => resp.json()).then((data) => {
            data.success?alert("Product Inserted"):alert("Product not inserted")
       });
    }
  };

  return (
    <div className='addproduct'>
      <h2>Add Product</h2>
      <form className='addproductform'>
        <div className="addproductitemfield">
          <label>Product Name:</label>
          <input value={productDetails.name} onChange={changeHandler} type='text' name='name' placeholder='Enter product name' />
        </div>
        <div className="addproductitemfield">
          <label>Price:</label>
          <input value={productDetails.new_price} onChange={changeHandler} type='number' name='new_price' placeholder='Enter product price' />
        </div>
        <div className="addproductitemfield">
          <label>Old Price:</label>
          <input value={productDetails.old_price} onChange={changeHandler} type='number' name='old_price' placeholder='Enter product price' />
        </div>
        <div className="addproductitemfield">
          <label>Description:</label>
          <textarea placeholder='Enter product description'></textarea>
        </div>
        <div className="addproductitemfield">
          <label>Category:</label>
          <select value={productDetails.category} onChange={changeHandler} name='category'>
            <option value='women'>Women</option>
            <option value='men'>Men</option>
            <option value='kid'>Kids</option>
          </select>
        </div>
        <div className="addproductitemfield upload-field">
          <label htmlFor='file-input'>
            <img src={image ? URL.createObjectURL(image) : upload_area} alt="Upload" className='addproduct-img'/>
          </label>
          <input onChange={imageHandler} type="file" name='image' id='file-input' hidden />
        </div>
        <button onClick={Add_Product} type='button' className='addproduct-btn'>Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
