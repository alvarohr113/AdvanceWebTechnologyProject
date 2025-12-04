import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-nav">
            <div className="descriptionbox-navbox">Description</div>
            <div className="descriptionbox-navbox fade">Reviews (23)</div>
        </div>
        <div className="descriptionbox-descript">
            <p>
            Hemos diseñado esta chaqueta de fútbol ESSENTIAL 
            para protegerte del frío en los desplazamientos,
             entrenamientos o calentamiento, con cuello alto y corte ceñido.
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox