import { useEffect, useState } from 'react';
import { supabase } from '../supabase-client';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

interface Character {
    id: number,
    created_at: string;
    name: string;
    role: string;
    color: string;
}

function Edit() {
    const [characters, setCharacters] = useState<Character[]>([]);

    const { id } = useParams<{ id: string }>()

    const navigate = useNavigate();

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

    const character = characters.find(c => c.id === Number(id));

    const [info, setInfo] = useState({
        name: "",
        role: "Crewmate",
        color: "red"
    });

    useEffect(() => {
        if (character) {
            setInfo({
            name: character.name,
            role: character.role,
            color: character.color
            });
        }
    }, [character]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const { error } = await supabase
        .from("crewmate").update(info).eq('id', Number(id));

        if (error) {
            console.error('Error updating data:', error.message);
            return;
        }

        alert('Character updated successfully!');
    }

    const deleteCharacter = async (id: string | undefined) => {

        const { error } = await supabase.from("crewmate").delete().eq('id', id);

        if (error) {
            console.error('Error deleting character:', error.message);
            return;
        }

        console.log(`Character with id ${id} deleted successfully.`);
        alert(`${info.name} was deleted successfully.`);
        navigate('/Gallery');
    }

    if (!character) {
        return <div>Loading...</div>;
    }

    return (
    <div>
        <h1>Edit Page for {character.name}</h1>
        <p>This is the edit page.</p>
        <form onSubmit={handleSubmit}>
            <label>
            Name:
            <input type="text" name="name" value={info.name} required onChange={(e) => {
                setInfo({ ...info, name: e.target.value });
             }} />
            </label>
            <label>
            Role:
                <select name="role" value={info.role} required onChange={(e) => {
                    setInfo({ ...info, role: e.target.value });
                    }}>
                    <option value="Crewmate">Crewmate</option>
                    <option value="Imposter">Imposter</option>
                    <option value="Engineer">Engineer</option>
                    <option value="Ghost">Ghost</option>
                </select>
            </label>
            <label>
                Color:
                <select name="color" value={info.color} required onChange={(e) => {
                    setInfo({ ...info, color: e.target.value });
                    }}>
                    <option value="red">Red</option>
                    <option value="orange">Orange</option>
                    <option value="yellow">Yellow</option>
                    <option value="green">Green</option>
                    <option value="blue">Blue</option>
                    <option value="purple">Purple</option>
                    <option value="pink">Pink</option>
                    <option value="brown">Brown</option>
                    <option value="black">Black</option>
                    <option value="white">White</option>
                </select>
            </label>
            <button type="submit" className='confirm'>Confirm</button>
        </form>
        <br/>
        <button onClick={() => deleteCharacter(id)} className='delete'>Delete</button>
    </div>
    );
}   

export default Edit;