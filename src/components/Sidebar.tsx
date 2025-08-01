import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <h1>Crewmates</h1>
      <ul>
        <li><Link to={"/"} className='link'>Home</Link></li>
        <li><Link to={"/Create"} className='link'>Create</Link></li>
        <li><Link to={"/Gallery"} className='link'>Gallery</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;