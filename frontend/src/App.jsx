
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import List_update from './pages/List_update'
import List_add from './pages/List_add'
import List from './pages/List'


function App() {
  
  return (
    <BrowserRouter>
    <div>
      <Routes>
      
        <Route path='/' element={<List/>}/>
        <Route path='/add' element={<List_add/>}/>
        <Route path='/update' element={<List_update/>}/>
        
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App
