import React, { useContext } from 'react'
import { UserContext } from '../App'

function Home() {
    const {user,setUser}=useContext(UserContext)
  return (
    <>
      <h2>Welcome to Home Page {user}</h2>
      <button onClick={()=>{
        setUser(null)
      }}>Log out</button>
    </>
  )
}

export default Home
