import React, { useEffect, useState } from 'react'
import './ListProduct.css'
import cross_icon from '../../assets/cross_icon.png'

const ListProduct = () => {


  const [allproducts,setAllProducts] = useState([]);

  const fetchInfo = async () =>{
      await fetch('http://localhost:4000/allproducts')
      .then((res)=>res.json()).then((data)=>{setAllProducts(data)});

  }

  useEffect(()=>{
    fetchInfo();

  },[])

  const removeProduct = async (id) => {
      const response = await fetch(`http://localhost:4000/removeproduct`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type':'application/json',
        },
        body: JSON.stringify({id:id}),
      });

      await fetchInfo();
  };

  return (
    <div className='listproduct'>
      <h1>All products: </h1>
      <div className="lisproductsformatmain">
        <p>Products</p>
        <p>Title</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Delete</p>
      </div>
      <div className="listallproducts">
        <hr />
        {allproducts.map((product,index)=>{
          return <>
              <div key={index} className="listproductformatmain lisproduct-format">
              <img src={product.image} alt="" className="listproduct-image" />
              <p>{product.name}</p>
              <p>${product.new_price}</p>
              <p>{product.category}</p>
              <img onClick={()=>{removeProduct(product.id)}} src={cross_icon} alt="" className="listproductremoveicon" />
          </div>
          <hr />
          </>
        })}
      </div>
    </div>
  )
}

export default ListProduct