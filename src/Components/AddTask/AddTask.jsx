import React, { useEffect, useState } from 'react'
import "./AddTask.css"

function AddTask(props) {
    const [showInputBox, setShowInputBox] = useState(false)
    const [input, setInput]= useState(props.default || "")

    useEffect(() => {
  setInput(props.default || "");
}, [props.default]);

  return (
    <div className='addTask'>
        {
            showInputBox ? <form 
        onSubmit={(e)=>{
            e.preventDefault()
            if(props.onSubmit)props.onSubmit(input)
                setShowInputBox(false)
                setInput("")
        }}
        className={`inputForm ${props.editClass|| ""}`}>
            <input
            id='input-field'
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            type="text"
            placeholder={props.placeholder}
            autoFocus />
            <div className="addTask-footer">
                <button className='add-btn' type="submit">{props.btnText || "Add"}</button>
                <i 
                onClick={()=>setShowInputBox(false)}
                class="fa-solid fa-xmark"></i>
            </div>
        </form>:<p className={`editable-display ${props.displayClass ||""}`} onClick={()=>setShowInputBox(true)}><span><i class="fa-solid fa-plus"></i></span>{props.text || "Add item"}</p>
        }
        
        
    </div>
  )
}

export default AddTask