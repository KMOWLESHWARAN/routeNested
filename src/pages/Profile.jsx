import { useParams } from 'react-router-dom'
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Profile() {
  let {newUser} = useParams();
  return (
    <div>
        <h1>Profile : {newUser}</h1>
        <Link to="userdetails">UserDetails</Link>
        <Link to="useraddress">Useraddress</Link>
        <Outlet/>
    </div>
  )
}

export default Profile
