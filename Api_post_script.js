const express = require('express');
const Joi = require('joi'); //used for validation
const app = express();
app.use(express.json());
 
var request = require('request');
const AssetData = {
    assetSeqNo: 0,
    customerId: 300,
    collection: "assets_seq",
};
Seq(AssetData)
module.exports = {
    init: init
}
function Seq(formData) {
    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
    var ip = "165.232.181.85"
    // var url = "http://localhost:7070/api/assets_seq";
    var url = "http://" + ip + "/api/v1/document";

    request({
        url: url,
        method: "POST",
        json: true,
        body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        console.log("body", body);
    })
}

function init() {
    console.log("stated")

}
init()
// const students = [
// {title: 'Jockey', id: 1},
// {title: 'John', id: 2},
// {title: 'Joker', id: 3}
// ]
 
//READ Request Handlers
app.get('/', (req, res) => {
res.send('Welcome to Edurekas REST API with Node.js Tutorial!!');
});
 
app.get('/api/assets_seq', (req,res)=> {
res.send(AssetData);
});
 
app.get('/api/assets_seq/:id', (req, res) => {
const book = AssetData.find(c => c.id === parseInt(req.params.id));
 
if (!book) res.status(404).send('<h2 style="font-family: Malgun Gothic; color: darkred;">Ooops... Cant find what you are looking for!</h2>');
res.send(book);
});
 
//CREATE Request Handler
app.post('/api/assets_seq', (req, res)=> {
// app.post('/api/seq', (req, res)=> {
 
const { error } = validateBook(req.body);
if (error){
res.status(400).send(error.details[0].message)
return;
}
const book = {
id: AssetData.length + 1,
title: req.body.title
};
AssetData.push(book);
res.send(book);
});
 
//UPDATE Request Handler
app.put('/api/assets_seq/:id', (req, res) => {
const book = AssetData.find(c=> c.id === parseInt(req.params.id));
if (!book) res.status(404).send('<h2 style="font-family: Malgun Gothic; color: darkred;">Not Found!! </h2>');
 
const { error } = validateBook(req.body);
if (error){
res.status(400).send(error.details[0].message);
return;
}
 
book.title = req.body.title;
res.send(book);
});
 
//DELETE Request Handler
app.delete('/api/assets_seq/:id', (req, res) => {
 
const book = AssetData.find( c=> c.id === parseInt(req.params.id));
if(!book) res.status(404).send('<h2 style="font-family: Malgun Gothic; color: darkred;"> Not Found!! </h2>');
 
const index = AssetData.indexOf(book);
AssetData.splice(index,1);
 
res.send(book);
});
 
function validateBook(book) {
const schema = {
title: Joi.string().min(3).required()
};
return Joi.validate(book, schema);
 
}
 
//PORT ENVIRONMENT VARIABLE
const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`server is running on ${port}`));