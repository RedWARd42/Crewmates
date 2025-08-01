import { useState } from 'react';
import { useEffect } from 'react';
import { supabase } from '../supabase-client';

interface Character {
    id: number,
    created_at: string;
    name: string;
    role: string;
    color: string;
}

function Create() {
    const [newCharacter, setNewCharacter] = useState({
        name: "",
        role: 'Crewmate',
        color: 'red'
    });

    const [characters, setCharacters] = useState<Character[]>([]);
    
    const fetchCharacters = async () => {
        const { error, data } = await supabase
        .from("crewmate")
        .select('*')
        .order('created_at', { ascending: true })
        
        if (error) {
            console.error('Error fetching data:', error.message);
            return;
        }

        setCharacters(data);
    }

    useEffect(() => {
        fetchCharacters();
    }, []);

    console.log(characters);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Form submitted');

    const {error} = await supabase
    .from("crewmate")
    .insert([newCharacter]);
    if (error) {
        console.error('Error inserting data:', error.message);
        return;
    }

    setNewCharacter({
        name: '',
        role: 'Crewmate',
        color: 'red'
    });

    alert('Character created successfully!');

    }
  return (
    <div className="create">
      <h1>Create a New Crewmate</h1>
      <p>Fill in the details below to create your character.</p>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={newCharacter.name} required onChange={(e) => {
            setNewCharacter({ ...newCharacter, name: e.target.value });
            console.log(newCharacter);
          }}/>
        </label>
        <label>
          Role:
            <select name="role" value={newCharacter.role} required onChange={(e) => {
                setNewCharacter({ ...newCharacter, role: e.target.value });
                console.log(newCharacter);
            }}>
                <option value="Crewmate">Crewmate</option>
                <option value="Imposter">Imposter</option>
                <option value="Engineer">Engineer</option>
                <option value="Ghost">Ghost</option>
            </select>
        </label>
        <label>
            Color:
            <select name="color" value={newCharacter.color} required onChange={(e) => {
                setNewCharacter({ ...newCharacter, color: e.target.value });
                console.log(newCharacter);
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
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default Create;