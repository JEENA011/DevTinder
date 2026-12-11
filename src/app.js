const express = require('express');

const app = express(); // express app created


// created a web server using express.js which listening to port number 3000 ,
//  if any request comes into this port no 3000 it will listen that request.

app.use('/', (req, res) => {  // use() used to use the express app methods for certain operation to perform.
    res.send('Hello Manish Jeena !'); // send() is used to send the response back to client after listening the request. 
                                        // it takes minimum 1 parameter as a callback method which runs on default port but 1st paramter can be given as a path, when that path matches it will call the callback method of that.
})

app.listen(3000, () => {
        console.log('server is successfully listening on port number 3000');
}); 
