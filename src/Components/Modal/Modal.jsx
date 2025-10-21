import React from 'react'
import "./Modal.css"

function Modal(props) {
  return (
    <div className='modal-container' onClick={()=>props.onClose?props.onClose():""}>
        <div className="modal-content custom scroll" onClick={(e)=>e.stopPropagation()}>
            {props.children}
        </div>
    </div>
  )
}

export default Modal