// const express = require('express');

// const app = express(); // express app created

// // created a web server using express.js which listening to port number 3000 ,
// //  if any request comes into this port no 3000 it will listen that request.

// // Order matters a lot when using request url and handlers ----

// // app.use('/hello', (req, res) => { // Order matters a lot if partial route matches it will give priority to the top route path  only which matches partially.
// //         res.send('hello 1 time');
// // })

// app.use('/', (req, res) => {  // use() used to use the express app methods for certain operation to perform.
//     res.send('Hello Manish Jeena !'); // send() is used to send the response back to client after listening the request.
//                                         // it takes minimum 1 parameter as a callback method which runs on default port but 1st paramter can be given as a path, when that path matches it will call the callback method of that.
// })

// // app.use('/hello/myName', (req, res) => {
// //         res.send('hello my name');
// // })

// app.listen(3000, () => {
//         console.log('server is successfully listening on port number 3000');
// });

//......................................................................................................

const express = require("express");

const app = express(); // express app created


// app.use() takes all request calls either it be GET, POST, DELETE if URL matches. creates confusion and follows top-bottom order.

// app.use("/user", (req, res) => {
//   res.send("HAHAHAHA");
// });


// app.get() , app.post(), app.delete() recieves the same type of call mentioned either GET / POST / DELETE. No confusion here.

app.get("/user", (req, res) => {
  res.send({ firstName: "Manish", lastName: "Jeena" });
});

app.post("/user", (req, res) => {
  res.send("User data saved successfully...");
});

app.delete("/user", (req, res) => {
  res.end("User data deleted successfully...");
});

app.listen(3000, () => {
  console.log("server is successfully listening on port number 3000");
});
