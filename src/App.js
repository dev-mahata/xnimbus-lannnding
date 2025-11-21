import logo from './logo.svg';
import './App.css';
import Navbar from "./components/Navbar/Navbar"
import Home from "./components/Home/Home"


function App() {
  return (
    <div className='px-20 pt-6 font-medium text-sm h-[100vh] overflow-hidden'>
      <Navbar/>
      <Home/>
    </div>
  );
}

export default App;
