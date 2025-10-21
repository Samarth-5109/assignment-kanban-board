import React, { useState } from 'react'
import "./Card.css"
import Label from '../Label/Label'
import Dropdown from '../Dropdown/Dropdown'
import Modal from '../Modal/Modal'
import CardInfo from './CardInfo/CardInfo'



function Card(props) {
  const[showDropdown, setShowDropdown]=useState(false)
  const[showModal, setShowModal]= useState(false)
  const [showTooltip, setShowTooltip] = useState(false);
  return (
    <>
    {
      showModal && <CardInfo 
      card={props.card}
      onClose={()=> setShowModal(false)}
      updateCard={props.updateCard}
      boardId={props.boardId}
      />
      
    }
    <div className="card-container" 
    draggable
     onDragStart={(e) => {
          e.stopPropagation();
        }}
    onDragEnd={(e)=>{
      e.stopPropagation();
      props.handleDragEnd(props.card?.id, props.boardId)}}
    onDragEnter={(e)=>{
      e.stopPropagation();
      props.handleDragEnter(props.card?.id, props.boardId)}}
    onClick={()=>setShowModal(true)}
    onMouseEnter={() => setShowTooltip(true)}
    onMouseLeave={() => setShowTooltip(false)}

    > 
    
    
    <div className='card-header'> 
      {/* {
        props.card?.labels?.map((item, index)=>(
          <Label key={index} text={item.text} color={item.color}/>
        ))
      } */}
      <div className="card-labels">
    {props.card?.labels?.length > 0 ? (
      props.card.labels.map((item, index) => (
        <Label key={index} text={item.text} color={item.color} />
      ))
    ) : (
      <div className="label-placeholder"></div>
    )}
  </div>
          <div className="dropdown-container" 
          onClick={(e)=>{
            e.stopPropagation();
            setShowDropdown(true)}}
            >
            <i class="fa-solid fa-ellipsis"></i>
            {showDropdown && ( 
              <Dropdown onClose={()=>setShowDropdown(false)}>
              <div className='dropdown-card'>
                <p onClick={()=>props.removeCard(props.card?.id, props.boardId)}>Delete Card</p>
              </div>
            </Dropdown>)}
           
          </div>
    </div>
    <h4 className='card-title'>{props.card?.title}</h4>
    <div className="due-date">
      {props.card?.date &&
        (<>
        <i className="fa-solid fa-calendar"></i>
        <p>{props.card?.date}</p>
        </>)
      }
    </div>

    {showTooltip && (props.card?.desc || props.card?.date) && (
          <div className="card-tooltip">
            {props.card?.desc && <p>{props.card.desc}</p>}
            {props.card?.date && <p>📅 {props.card.date}</p>}
          </div>
        )}
    </div>
    
    </>
  )
}

export default Card