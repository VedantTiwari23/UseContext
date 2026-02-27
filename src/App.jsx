import UserContextProvider from "./Context/UserContextProvider";
import "./App.css";
import Login from "./Components/Login";
import Profile from "./Components/Profile";

function App() {
  return (
    <UserContextProvider>
      <div className="app">
        <h1>ENTER SECURITY PASSWORD 💪🏼</h1>
        <div className="container">
          <Login />
          <Profile />
        </div>
      </div>
    </UserContextProvider>
  )
}

export default App;
