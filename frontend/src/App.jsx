import Home from "./components/home/home";
import Navbar from "./components/navbar/navbar";
import './index.css'

function App() {
  return (
    <div className="container">
      <Navbar/>
      <Home/>
    </div>
  );
}

export default App;