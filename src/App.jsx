import{Route,Routes} from 'react-router-dom'
import "./App.css";
import Rootlayout from "./components/layout/Rootlayout";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <>

    <Routes>
      <Route path='/' element={<Rootlayout />}>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
      </Route>
    </Routes>


    </>

    
  )
}

export default App;