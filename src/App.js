import { Route, Routes } from 'react-router-dom';
import './App.css';
import Explore from './components/Explore';
import Home from './components/Home';
import Login from './components/Login';
import Profile from './components/Profile';
import Reel from './components/Reel';
import Singup from './components/Singup';
import Slidebar from './components/Slidebar';
import Notifications from './components/Notifications';
import Messages from './components/Messages';



function App() {
  return (
    <>
{/* 
    <Routes>
      <Route path='/' element={<Slidebar/>} />
      <Route path='/explore' element={<Explore/>} />
      <Route path='/home' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/messages' element={<Messages/>}/>
      <Route path='/notifications' element={<Notifications/>}/>
      <Route path='/reel' element={<Reel/>}/>
      <Route path='/singup' element={<Singup/>}/> 
    </Routes> */}
     <div className="flex h-screen">
        
        <Slidebar/>
        <div className="flex-1 p-4 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/explore" element={<Explore />} />
            <Route path='/reel' element={<Reel/>}/>
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
  
 
    </>
  );
}

export default App;
