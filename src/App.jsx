import './App.css'
import './index.css'
import Navber from './Componrnts/Navber/Navber'
import AvailablePlayers from './Componrnts/Available-Players/Available-Players'
import BodyTitle from './Componrnts/Body-Title/Body-Title'
import SelectedPlayers from './Componrnts/Selected-players/Selected-players'
import { useState } from 'react'

function App() {
  const [toggle, settoggle]=useState(true)
  const [price, setprice]=useState(60000000)

  return (
    <>
    <div className='max-w-11/12 mx-auto  box-border'>
      <Navber price= {price}></Navber>
      <BodyTitle 
      settoggle={settoggle}
      toggle={toggle}
      ></BodyTitle>
      {
        toggle===true?
        <AvailablePlayers price= {price} setprice={setprice} ></AvailablePlayers>:<SelectedPlayers></SelectedPlayers>
      }
      
      
    </div>
    </>
  )
};

export default App
