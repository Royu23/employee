import logo from './logo.svg';
import './App.css';
import Home from './components/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import EmployeeDetails from './Pages/EmployeeDetails';
 
function App() {
  return (
   
    <BrowserRouter>
    <Routes> 
 
 <Route path='/viewdetails/:chumma' element={<EmployeeDetails />}/>
 <Route path='/'element={<Home/>}/>
    </Routes>
    </BrowserRouter>


  )
}
export default App;
