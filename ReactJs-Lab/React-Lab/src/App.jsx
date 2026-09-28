
import Crud from "./Demo/Crud";


// export const UserContext=createContext()
function App() {
  // const [user , setUser]=useState(null);
  return (
    <>
      {/* <UserContext value={{user,setUser}}>
        {user ? <Home/> : <Login/>}
      </UserContext> */}
      <Crud/>
    </>
  )
}

export default App;
