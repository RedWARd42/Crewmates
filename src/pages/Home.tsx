import '../App.css'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Crewmates!</h1>
      <p>Click below to start creating!</p>
      <button><Link to="/Create" className='link'>Create a new crewmate</Link></button>
    </div>
  );
}

export default Home;