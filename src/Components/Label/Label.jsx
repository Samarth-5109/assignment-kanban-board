import React from 'react'
import "./Label.css"

// function Label({text, color, close}) {
//   return (
//     <div className='label-tag' style={{backgroundColor:color}}>
//         {text}
//         {/* {close && <span><i class="fa-solid fa-xmark"></i></span>} */}
        
//     </div>
//   )
// }

// export default Label
function Label({ text, color, onClose }) {
  return (
    <div className='label-tag' style={{ backgroundColor: color }}>
      <span>{text}</span>
      {onClose && (
        <span className="close-icon" onClick={(e) => {
          e.stopPropagation(); // prevents parent click
          onClose(); // call the close handler
        }}>
          <i className="fa-solid fa-xmark"></i>
        </span>
      )}
    </div>
  )
}

export default Label