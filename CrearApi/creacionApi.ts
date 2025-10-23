import express from "express";
import cors from "cors";


const app = express();
const port = 3000;

type Person = {
    id: number,
    name: string,
    lastName: string

}

let personas : Person[] = [{
    id:1,
    name: "juan", 
    lastName : "jose"
},

{
    id:2,
    name: "jose", 
    lastName : "perez"
}]

app.use(cors());

app.use(express.json());

app.get("/", (req, res)=> {
    res.json({
        message: "Hey, estás conectado"
    })
});

app.get("/personas/:id", (req, res) => {
    const idParams = req.params.id;
    const realId = Number(idParams)
    const buscao = personas.find((elem)=> elem.id === realId);
    buscao ? res.json(buscao) : res.status(404).json({
        error: "Dicha persona no existe"
    })
})

app.post("/personas/", (req, res)=>{

    const lastID = personas.at(-1)?.id;
    const newId = lastID ? lastID+1 : 0;

    const newName = req.body.name;
    const newLastName = req.body.lastName;

    
    if (typeof(newName) == "string" && typeof(newLastName) == "string"){

        const newPerson: Person = {
        id: newId,
        name: newName,
        lastName : newLastName
    }

        personas.push(newPerson);
        res.status(201).json(newPerson);
        
    } else{
        res.status(404).send("Wrong body for personas creation");
    }
    
    //personas.push(req.body);
    res.status(201).json(req.body);    //201 es un código que indica que se crea
});

app.put("/persons/:id", (req, res) => {
    const id = Number(req.params.id);
    personas = personas.map((elem)=> id == elem.id ? {...elem, ...req.body} : elem);
    res.status(202).send("Personaje modificado");
    });

app.delete("/persons/:id", (req, res)=> {
    personas = personas.filter((elem)=>elem.id !== Number(req.params.id));
    res.status(204).send("Personaje eliminado");
})


app.listen(port, ()=> {console.log("Ey esto funciona y esta en el puerto: " + port)})

// app.get("/", (req, res)=>{
//     //res.send("Ey te has coneectado, esto funciona")
//     res.json({
//         message: "hey, estás conectado"
//     })
// });


