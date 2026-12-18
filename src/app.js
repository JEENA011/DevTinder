// const express = require('express');

// const app = express(); // express app created

// // created a web server using express.js which listening to port number 3000 ,
// //  if any request comes into this port no 3000 it will listen that request.

// // Order matters a lot when using request url and handlers ----

// // app.use('/hello', (req, res) => { // Order matters a lot if partial route matches it will give priority to the top route path  only which matches partially.
// //         res.send('hello 1 time');  // this callback method is called 'ROUTE HANDLER'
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

// const express = require("express");

// const app = express(); // express app created

// app.use() takes all request calls either it be GET, POST, DELETE if URL matches. creates confusion and follows top-bottom order.

// Accepted request URLS - /user , /user/hello

// app.use("/user", (req, res) => {
//   res.send("HAHAHAHA");
// });

// app.get() , app.post(), app.delete() recieves the same type of call mentioned either GET / POST / DELETE. No confusion here.

// app.get("/user", (req, res) => {
//   res.send({ firstName: "Manish", lastName: "Jeena" });
// });

// app.post("/user", (req, res) => {
//   res.send("User data saved successfully...");
// });

// app.delete("/user", (req, res) => {
//   res.end("User data deleted successfully...");
// });

// app.listen(3000, () => {
//   console.log("server is successfully listening on port number 3000");
// });

//................................................................................................

// Advanced Routes techniques ---

// const express = require("express");
// const app = express(); // express app created

// // Reading the query params ---

// // req.query used to get a whole query sent from request URL - /user?userId=138867

// app.get("/user" , (req, res) => {
//         console.log('user query params' , req.query);
//         res.send({firstName: 'Sagar', lastName: 'Jeena'});
// })

// // Way of creating dynamic URL / Reading the Dynanic routes --- : means dynamic route.

// // req.params used to get the params with the query name defined here i.e - userId , type url in browser - http://localhost:3000/user/1212

// app.get("/user/:userID" , (req, res) => {
//         console.log('user params', req.params);
//         res.send({firstName: 'Shanti', lastName: 'Bisht'});
// })

// app.listen(3000, () => {
//   console.log("server is successfully listening on port number 3000");
// });

//........................................................................................................

// Without res.send() - call will go and stuck.

// const express = require('express');

// const app = express();

// app.use('/user', (req, res) => {
//     console.log('Handling the route user');
// })

// app.listen('7777', () => {
//         console.log("server is successfully listening on port number 7777");
// });

//..................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res) => {
//     console.log("hadling the route user1");
//     res.send("Response 1");
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully lisening on port number 7777");
// });

// // Result - on hitting http://localhost:7777/user on POSTMAN

// // Response 1 will be printed , bz as soon as it sees the res.send() it sends that response from the server and exit.

//..........................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res) => {
//     console.log("hadling the route user1");
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully lisening on port number 7777");
// });

// // Result - Unlimited call will go and go after hitting , http://localhost:7777/user -> send button through postman

//..........................................................................................................

// Using next method : To go to next route handler.

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("hadling the route user1");
//     next();
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully lisening on port number 7777");
// });

// // Result - Response 2 , on hitting http://localhost:7777/user through postman.

//....................................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("hadling the route user1");
//     res.send("Response 1");
//     next();
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully lisening on port number 7777");
// });

// // Result - Response 1 will be sent to client, and as soon as it sees res.send() at line 192
// // so it throws an error bz, already response has been served to a client.

//.......................................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("hadling the route user1");
//     next();
//     res.send("Response 1");
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully lisening on port number 7777");
// });

// // Result - Response 2 will be sent to client, and as soon as it sees res.send() at line 215
// // so it throws an error bz, already response has been served to a client.

//...................................................................................................................

// Eg of Multiple Route Handlers ----

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res) => {
//     console.log("handling the route user2");
//     res.send("Response 2");
//   },
//   (req, res) => {
//     console.log("handling the route user3");
//     res.send("Response 3");
//   },
//   (req, res) => {
//     console.log("handling the route user4");
//     res.send("Response 4");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });

// // Result - Response 2 will be sent to client and exit...

//.................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     res.send("Response 4");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });

// // Result : Response 4 will be sent to client and exit...

//......................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     // res.send("Response 4");
//     next();
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });

// // Result - it will throw an error 'Cannot GET /user' bz, when it comes to line numer 326 , it expects the next route handler to send back the response to client .

//.............................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     // res.send("Response 4");
//     // next();
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });

// // Result : as soon as it comes to 363 line number , request call will go and go on hitting the url - http://localhost:7777/user.

//........................................................................................................................

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     // res.send("Response 4");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user5");
//     res.send("Response 5");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });


// // Result - On hitting the http://localhost:7777/user , it will send back the Response 5 , 
// // so Express allows as many request handlers you want to make but it should have an end with res.end() 
// // to serve final response to a client, otherwise it throws an error.

//.............................................................................................................................

// Eg of Multiple Rouute handlers as an array ---

// const express = require("express");
// const app = express();

// app.use(
//   "/user", [
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     // res.send("Response 4");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user5");
//     res.send("Response 5");
//   }],
// );

// app.listen(3000, () => {
//   console.log("server is successfully listening on port number 3000");
// });


// Result - Response 5 will be sent back to client.

//............................................................................................................

// Eg of multiple route handlers - some array of route handlers and others simple.

// const express = require("express");
// const app = express();

// app.use(
//   "/user",
//   (req, res, next) => {
//     console.log("handling the route user1");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user2");
//     // res.send("Response 2");
//     next();
//   },[  // Array of specific route handlers - gives same result as above eg
//   (req, res, next) => {
//     console.log("handling the route user3");
//     // res.send("Response 3");
//     next();
//   },
//   (req, res, next) => {
//     console.log("handling the route user4");
//     // res.send("Response 4");
//     next();
//   }],
//   (req, res, next) => {
//     console.log("handling the route user5");
//     res.send("Response 5");
//   },
// );

// app.listen(7777, () => {
//   console.log("server is successfully listening on port number 7777");
// });

// Result - Response 5 will be sent back to the client here as well.

//........................................................................................................................

