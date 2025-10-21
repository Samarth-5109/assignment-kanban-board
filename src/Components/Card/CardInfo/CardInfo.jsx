import React, { useEffect, useState } from 'react'
import Modal from '../../Modal/Modal'
import "./CardInfo.css"
import AddTask from "../../AddTask/AddTask"
import Label from '../../Label/Label'

function CardInfo(props) {

  const [activeColor, setActiveColor]=useState("")

  //  const {title, labels, desc, date, tasks}= props.card;
   const [values, setValues]= useState({...props.card})

  const colors = [
    "#a8193d",
    "#4fcc25",
    "#1ebffa",
    "#8da377",
    "#9975bd",
    "#cf61a1",
    "#240959",
  ];

  useEffect(()=>{
    props.updateCard(props.card.id, props.boardId, values)
  },[values])

  const addLabel=(value, color)=>{
    const index=values.labels?.findIndex((item)=>item.text===value)
    if(index>-1) return;
    const label={
      text: value,
      color,
    }

    setValues({...values, labels:[...values.labels, label]})
    setActiveColor("")
  }

  const removeLabel=(text)=>{
    const tempLabels=values.labels?.filter((item)=>item.text!==text)

    setValues({...values, labels:tempLabels})
  }
  return (
        <Modal onClose={()=>props.onClose()}>
            <div className="cardinfo">
              <div className="cardinfo-box">
                <div className="cardinfo-box-title">
                  <p><span><i class="fa-solid fa-font"></i></span> Title</p>

                  </div> 
                  <div className='addTask-box'>
                    <AddTask 
                    text={values.title} placeholder="Enter title" btnText="Set Title" default={values.title} onSubmit={(value)=>setValues({...values,title:value})}/> 
                  </div>
                  
              </div>

              <div className="cardinfo-box">
                <div className="cardinfo-box-title">
                  <p><span><i class="fa-solid fa-list"></i></span> Description</p>

                  </div> 
                  <div className='addTask-box'>
                    <AddTask 
                    text={values.desc} default={values.desc} placeholder="Enter Description" btnText="Set Description" onSubmit={(value)=>setValues({...values,desc:value})}/> 
                  </div>
                  
              </div>

              <div className="cardinfo-box">
                <div className="cardinfo-box-title">
                  <p><span><i class="fa-solid fa-calendar"></i></span> Date</p>

                  </div> 
                  
                  <div className='addTask-box'>
                     <input type="date" defaultValue={values.date ? new Date(values.date).toISOString().substr(0,10): ""}
                     onChange={(e)=> setValues({...values, date: e.target.value})}
                     />
                  </div>
              </div>

              <div className="cardinfo-box">
                <div className="cardinfo-box-title">
                  <p><span><i class="fa-solid fa-tag"></i></span> Labels</p>

                  </div> 
                  <div className="cardinfo-labels">
                    {values.labels?.map((item, index)=>(
                      <Label onClose={()=>removeLabel(item.text)}
                      key={item.text + index}
                      color={item.color}
                      text={item.text}
                      />
                    ))} 
                  </div>
                  <div className="cardinfo-label-colors">
                    
                    {
                      colors.map((item, index)=>(
                      <li key={index} 
                      style={{backgroundColor:item}}
                      className={item===activeColor?"active":""}
                      onClick={()=>setActiveColor(item)
                        
                      }
                      />))
                    }
                  
                  </div>
                  
                  <div className='addTask-box'>
                      <AddTask 
                    text="Add Label" placeholder="Enter Label" buttonText="Add" onSubmit={(value)=> addLabel(value, activeColor)}/>
                  </div>
              </div>
            </div>
        </Modal>
    
  )
}

export default CardInfo