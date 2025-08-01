import Card from '../components/Card';
import { useState, useEffect } from 'react';
import { supabase } from '../supabase-client';

interface Character {
    id: number,
    created_at: string;
    name: string;
    role: string;
    color: string;
}

function Gallery() {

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
  }

  useEffect(() => {
        fetchCharacters();
    }, []);

  return (
    <div>
      <h1>Gallery Page</h1>
      <p>This is the gallery page.</p>
      <div className='gallery'>
        {characters.map(character => (
            <Card 
                key={character.id} 
                id={character.id}
                name={character.name} 
                role={character.role} 
                color={character.color} 
            />
        ))}
      </div>
    </div>
  );
}

export default Gallery;