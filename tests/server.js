const express = require ('express');
const path = require ('path');


const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname,'..')))

app.get('/api/data',(req, res)=>{
   
    res.json({message: 'Hello to Everyone'});
});

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});8
