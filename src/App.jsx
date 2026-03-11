import {Routes,Route} from 'react-router-dom';
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import { Link } from 'react-router-dom';
import Settings from './pages/Settings';
import Userdetails from './pages/Userdetails';
import Useraddress from './pages/Useraddress';

function App() {

  const user ="Mouly";

  return (
    <>
      <ol>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to={`/profile/${user}`}>Profile</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ol>
      <Routes>
        <Route path="/dashboard" element={<Dashboard/>}/>

        <Route path="/profile/:newUser" element={<Profile/>}>
          <Route index element={<Userdetails/>}/>
          <Route path='userdetails' element={ <Userdetails/>} />
          <Route path='useraddress'  element={<Useraddress/>} />
        </Route>

        <Route path="/orders" element={<Orders/>}/>
        <Route path='/settings' element={ <Settings/> }/>
      </Routes>
    </>
  )
}

export default App
