import express from "express";
import cors from "cors";
import axios from "axios";


const app = express();
const port = 3000;

type Team = {

 id: number,
 name: string,
 city: string,
 titles: number

}

let teams: Team[] = [{
    
    id: 1, 
    name: "Lakers", 
    city: "Los Angeles", 
    titles: 17 
},

 { 
    id: 2,
    name: "Celtics", 
    city: "Boston", 
    titles: 17 
}
];

app.use(cors());
app.use(express.json());

app.get("/teams/", (req, res)=>{
    res.json(teams)
});


app.get("/teams/:id", (req, res) => {

    const idTeam = req.params.id
    const intId = Number(idTeam)
    const buscarId = teams.find((n)=> n.id === intId);

    buscarId ? res.json(buscarId) : res.status(404).json({
        message: "No existe un equipo con este ID"
    })

});


app.post("/teams/", (req, res) =>{
    const newId = Date.now();
    const teamName = req.body.name
    const teamCity = req.body.city
    const teamTitles = req.body.titles


    if (typeof(teamName) == "string" && typeof(teamCity) == "string" && typeof(teamTitles) == "number"){

    const newTeam : Team = {
        id: newId,
        name: teamName,
        city: teamCity,
        titles: teamTitles
    };

    teams.push(newTeam);
    res.status(201).json(newTeam);
    };
})



app.delete("/teams/:id", (req, res) =>{
    const eliminado = teams.find((elem)=> elem.id === Number(req.params.id))
    if (eliminado){
        teams = teams.filter((elem)=> elem.id !== Number(req.params.id));
        res.status(201).json(eliminado);
    }else{
        res.status(404).send("No existe un equipo con este ID")
    }
})


app.put("/teams/:id", (req, res)=> {
    const id= Number(req.params.id);
    const teamName = req.body.name
    const teamCity = req.body.city
    const teamTitles = req.body.titles


    if (typeof(teamName) == "string" || typeof(teamCity) == "string" || typeof(teamTitles) == "number"){
    
        teams = teams.map((elem)=>{
        if(id == elem.id){
            elem = {...elem ,...req.body}
        }
        return elem;
        })
        res.status(202).send("Equipo modificado");
    } else {
        res.status(404).send("Los parámetros son incorrectos")
    }
})


app.listen(port, ()=> {console.log("Ey esto funciona y esta en el puerto: " + port)})


//Ejercicio 2

const testApi = async() => {
    //Obtener todos los equipos (GET /teams).
    //Muestra la lista inicial en consola.
    const PromesaGet1 = (await(axios.get<Team[]>(`http://localhost:3000/teams`))).data;
    console.log(PromesaGet1);


    //Crear un nuevo equipo (POST /teams).
    // Envía un objeto con nombre, ciudad y títulos, por ejemplo:
    // { name: "Bulls", city: "Chicago", titles: 6 }   
    const miEquipo : Team = {
        id: 5,
        name: "Bulls", 
        city: "Chicago", 
        titles: 6
    }

    axios.post(`http://localhost:3000/teams`, miEquipo);

    // Volver a obtener todos los equipos (GET /teams).
    // Comprueba que aparece el nuevo equipo.
    const PromesaGet2 = (await(axios.get<Team[]>(`http://localhost:3000/teams`))).data;
    console.log(PromesaGet2);


    //Eliminar ese equipo (DELETE /teams/:id).
    const eliminarEquipo : Team | undefined = PromesaGet2.find((n)=> n.name === miEquipo.name && n.city === miEquipo.city && n.titles === miEquipo.titles)

    const PromesaDelete = (await(axios.delete<Team>(`http://localhost:3000/teams/${eliminarEquipo?.id}`))).data;

    //Mostrar la lista final.
    const PromesaGetFinal = (await(axios.get<Team[]>(`http://localhost:3000/teams`))).data;
    console.log(PromesaGetFinal);

}

    setTimeout((testApi), 1000);
