import { Link } from 'react-router-dom';

function Card(props: { id: number, name: string; role: string; color: string }) {

    console.log(props.id);
    return (
        <div className="card">
            <h2>Name: {props.name}</h2>
            <h3>role: {props.role}</h3>
            <h3>color: {props.color}</h3>
            <img src='/Suspng.png' alt={props.name} />
            <br></br>
            <Link to={`${props.id}/Edit`}><button>Edit</button></Link>
            <Link to={`${props.id}`}><button>Details</button></Link>
        </div>
    );
}

export default Card;