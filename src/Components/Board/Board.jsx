import React, { useState } from 'react'
import "./Board.css"
import Card from '../Card/Card'
import AddTask from '../AddTask/AddTask'
import Dropdown from '../Dropdown/Dropdown'

function Board(props) {
  const[showDropdown, setShowDropdown]=useState(false)
  return (
    <div className='board'>
        <div className="board-header">
          <h2 className='board-title'>{props.board?.title}<span className='task-num'>{props.board?.cards?.length}</span></h2>
          <div className="dropdown-container" 
          onClick={(e)=>{  
            e.stopPropagation();
            setShowDropdown(true)}}
            >
            <i class="fa-solid fa-ellipsis"></i>
            {showDropdown && ( 
              <Dropdown onClose={()=>setShowDropdown(false)}>
              <div className='dropdown-card'>
                <p onClick={()=>props.removeBoard(props.board?.id)}>Delete Board</p>
              </div>
            </Dropdown>)}
           
          </div>
          
        </div>
        <div className="card-column scroll-bar"
        >
          {
            props.board?.cards?.map((item)=>(
              <Card key={item.id}
              card={item}
              removeCard={props.removeCard}
              boardId={props.board?.id}
              handleDragEnd={props.handleDragEnd}
              handleDragEnter={props.handleDragEnter}
              updateCard={props.updateCard}
              />
            ))
          }
          <AddTask text="Add Card" 
          placeholder="Enter your Card Title" 
          displayClass="app-board-add"
          onSubmit={(value)=>props.addCard(value,props.board?.id)}
          />
        </div>
        
    </div>
  )
}

export default Board