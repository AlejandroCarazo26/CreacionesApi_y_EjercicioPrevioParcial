// paso el id de un episodio y con ello me dices la cantidad de hombres, mujeres y "otro" que haya

import axios from "axios"

type Character = {
    id: number,
    name: string;
    status: 'Alive' | 'Dead' | 'unknown',
    species: string,
    type: string,
    gender: 'Female' | 'Male' | 'Genderless' | 'unknown',
    origin: {
      name: string,
      url: string,
    };
    location: {
      name: string,
      url: string,
    };
    image: string,
    episode: string[],
    url: string,
    created: string,// ISO date string
  
};

type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[]; // array de URLs a los personajes
  url: string;
  created: string;
};

const getGeneros = async(id: number) =>{
    const episodio : Episode = (await axios.get(`https://rickandmortyapi.com/api/episode${id}`)).data

    const personajes = episodio.characters.map(async (n)=>{
        return (await (axios.get(n))).data.gender;
    })

    const arrayGeneros = await Promise.allSettled(personajes)

    
}
