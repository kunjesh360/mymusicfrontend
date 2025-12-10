import { Routes, Route } from 'react-router-dom';
import Landing from './Landing';
import Register from './Register';
import Login from './Login';
import MyMusicPage from './Dashboard';


const NavBar = () => {
    return ( <div>
          <Routes>
            <Route path="/" element={<MyMusicPage />} />
            <Route path="/Sign-up" element={<Register />} />
            <Route path="/Sign-in" element={<Login />} />
         </Routes>


    </div> );
}
 
export default NavBar;