// <!-- <!DOCTYPE html>
// <html>
// <head>
//     <title>Simple Web App</title>
// </head>
// <body>
//     <h1>Hello, Tamil!</h1>
// </body>
// </html> 

const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, Docker World!');
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
