//////////////////////////
// Imports
//////////////////////////

const path = require("path");
const express = require("express");
const dotenv = require('dotenv')
dotenv.config()
//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, "../frontend");
const app = express();

//////////////////////////
// Middleware/Controllers
//////////////////////////

const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

//////////////////////////
// Listener
//creating endpoint 

//

const serveTrendingGifs = async (res,req,next) => {
    try{  
   const response = await fetch(`https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${proccess.dotenv.API_KEY}`)
   if(!response.ok){
    throw new Error(
        `Fetch failed: ${response.status} ${response.statusText}`
    )
   }
    const data = await response.json()
    res.send(data)
    }

    catch (error){
        res.status(503).send(error)
    }
    
}


app.get('/api/gifs',serveTrendingGifs)



/*const getGifs = (res, req, next) => {
    try{
        const gifs = await fetch(process.env.url);
        if(!gifs.ok){
            throw Error(`fetch failed. ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        

            
        }
 

};
app.get("/api/gif", getGifs);*?
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`));
