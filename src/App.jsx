import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Board from './Components/Board/Board'
import AddTask from './Components/AddTask/AddTask'

function App() {
  
  const [boards, setBoards]= useState(JSON.parse(localStorage.getItem("kanban"))||[]);
  const [target, setTarget] =useState({
    cardId:"", 
    boardId:"",})
  const [targetBoardId, setTargetBoardId] = useState("");

  const addCard=(title, boardId)=>{
    const card={
      id: Date.now()+Math.random(),
      title,
      labels:[],
      tasks:[],
      date:"",
      desc:"",
    }
    const index= boards.findIndex((item)=>item.id===boardId)
    if(index<0)return;

    const tempBoards=[...boards]
    tempBoards[index].cards.push(card)
    setBoards(tempBoards)
  }

  const removeCard=(cardId, boardId)=>{
    const boardIndex= boards.findIndex((item)=>item.id===boardId)
    if(boardIndex<0)return;

    const cardIndex= boards[boardIndex].cards.findIndex((item)=>item.id===cardId)
    if(cardIndex<0)return;

    const tempBoards=[...boards]
    tempBoards[boardIndex].cards.splice(cardIndex,1)
    setBoards(tempBoards)

  }

  const addBoard=(title)=>{
    setBoards([...boards, {
      id: Date.now()+Math.random(),
      title,
      cards:[],
    },
  ])
    
  }

  const removeBoard=(boardId)=>{
    const tempBoards=boards.filter(item=>item.id!==boardId)
    setBoards(tempBoards)


  }

  const handleDragEnter=(cardId, boardId)=>{
    
     setTarget({cardId, boardId,})
  }

  const handleDragEnd=(cardId, boardId)=>{
      let s_boardIndex, s_cardIndex, t_boardIndex, t_cardIndex;
    s_boardIndex = boards.findIndex((item) => item.id === boardId);
    if (s_boardIndex < 0) return;

    s_cardIndex = boards[s_boardIndex].cards?.findIndex(
      (item) => item.id === cardId
    );
    if (s_cardIndex < 0) return;

    t_boardIndex = boards.findIndex((item) => item.id === target.boardId);
    if (t_boardIndex < 0) return;

    t_cardIndex = boards[t_boardIndex].cards?.findIndex(
      (item) => item.id === target.cardId
    );
    if (t_cardIndex < 0) return;

    const tempBoards = [...boards];
    const sourceCard = tempBoards[s_boardIndex].cards[s_cardIndex];
    tempBoards[s_boardIndex].cards.splice(s_cardIndex, 1);
    tempBoards[t_boardIndex].cards.splice(t_cardIndex, 0, sourceCard);
    setBoards(tempBoards); 

    setTarget({
      boardId: "",
      cardId: "",
    });
  }

  const updateCard=(cardId, boardId, card)=>{
      const boardIndex= boards.findIndex((item)=>item.id===boardId)
    if(boardIndex<0)return;

    const cardIndex= boards[boardIndex].cards.findIndex((item)=>item.id===cardId)
    if(cardIndex<0)return;
 
    const tempBoards=[...boards]
    tempBoards[boardIndex].cards[cardIndex]= card;
    setBoards(tempBoards)

  }
  const handleBoardDragStart = (boardId) => {
  setTargetBoardId(boardId); 
};

const handleBoardDragEnter = (boardId) => {
  if (boardId === targetBoardId) return; 
  const s_boardIndex = boards.findIndex((b) => b.id === targetBoardId);
  const t_boardIndex = boards.findIndex((b) => b.id === boardId);
  if (s_boardIndex < 0 || t_boardIndex < 0) return;

  const tempBoards = [...boards];
  const [sourceBoard] = tempBoards.splice(s_boardIndex, 1);
  tempBoards.splice(t_boardIndex, 0, sourceBoard);
  setBoards(tempBoards);
};

  useEffect(()=>{
    localStorage.setItem("kanban", JSON.stringify(boards))
  })

  return (
    <div className='container'>
       <Navbar />
       <div className="boards-container">
        {
          boards.map((item)=>(
            <div
              className='board-wrapper'
              key={item.id}
              draggable
              onDragStart={(e) => {
    
    if (e.target.closest(".card-container")) return; 
    handleBoardDragStart(item.id);
  }}
              onDragEnter={(e) => {
    if (e.target.closest(".card-container")) return; 
    handleBoardDragEnter(item.id);
  }}
              onDragOver={(e) => e.preventDefault()} 
            >
            {/* <Board key={item.id} board={item}
            removeBoard={removeBoard}
            addCard={addCard}
            removeCard={removeCard}
            handleDragEnd={handleDragEnd}
            handleDragEnter={handleDragEnter}
            updateCard={updateCard}
            draggable
            onDragEnd={() => handleBoardDragEnd(item.id)}
            onDragEnter={() => handleBoardDragEnter(item.id)}
            /> */}
            <Board
      board={item}
      removeBoard={removeBoard}
      addCard={addCard}
      removeCard={removeCard}
      handleDragEnd={handleDragEnd}
      handleDragEnter={handleDragEnter}
      updateCard={updateCard}
    />
            </div>
          ))
        }
       <AddTask text="Add Board"
       placeholder="Enter board title"
       onSubmit={(value)=>addBoard(value)}
       />
       
       </div>
       

    </div>
  )
}

export default App
