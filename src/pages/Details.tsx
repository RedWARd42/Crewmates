import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../supabase-client';
import { Link } from 'react-router-dom';

interface Character {
    id: number,
    created_at: string;
    name: string;
    role: string;
    color: string;
}

function Details() {
    const [characters, setCharacters] = useState<Character[]>([]);

    const fetchCharacters = async () => {
            const { error, data } = await supabase
            .from("crewmate")
            .select('*')
            .order('created_at', { ascending: false })
            
            if (error) {
                console.error('Error fetching data:', error.message);
                return;
            }

            setCharacters(data);
            console.log(data);
    }

    useEffect(() => {
        fetchCharacters();
    }, []);

    const { id } = useParams<{ id: string }>()

    const character = characters.find(c => c.id === Number(id));

    if (!character) {
        return <div>Loading...</div>;
    }

    return (
    <div>
        <h1>Details Page for {character.name}</h1>
        <p>This is the details page.</p>
        <div className='details'>
            <h1>Name: {character.name}</h1>
            <h2>Role: {character.role}</h2>
            {character.role === "Imposter" ? <p>You are suspicious!</p> : null}
            {character.role === "Crewmate" ? <p>Find the Imposter!</p> : null}
            {character.role === "Engineer" ? <p>Fix the pipes!</p> : null}
            {character.role === "Ghost" ? <p>Boo! Go haunt someone!</p> : null}
            <h2>Color: {character.color}</h2>
            <Link to='Edit'><button>Edit</button></Link>
        </div>
    </div>
    );
}

export default Details;