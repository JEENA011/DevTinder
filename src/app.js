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

// app.get(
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

// Separate - Separate Route Handlers ---

// const express = require('express');
// const app = express();

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 1');
//     next();
// });

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 2');
//     res.send('Response User 2 !');
// });

// app.listen(3001, () => {
//     console.log('successfully listened in port no 3001');
// });

// // Result - Response User 2 !, so we can write multiple route handlers either together with array or without array ,
// // or separate -separate route handlers , they all execute in a same manner.

//...........................................................................................................

// Eg -

// const express = require('express');
// const app = express();

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 1');
//     res.send('Response User 1');
// });

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 2');
//     next();

// });

// app.listen(3001, () => {
//     console.log('successfully listened in port no 3001');
// });

// // Result - Response User 1 sent to a client.

//.............................................................................................................................

// // Eg --

// const express = require('express');
// const app = express();

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 1');
//     next();
// });

// app.use('/user', (req, res, next) => {
//     console.log('Handling Route User 2');
//     next();
// });

// app.listen(3001, () => {
//     console.log('successfully listened in port no 3001');
// });

// // Result - Cannot GET /user

//.....................................................................................................

// Eg of MIDDLEWARES AND REQUEST HANDLERS or RESPONSE HANDLERS ---

// const express = require("express");
// const app = express();

// app.use("/user", (req, res, next) => {
//   next();
// });

// app.get(
//   "/user",
//   (req, res, next) => { // Middleware - if any route handler comes in between before going to response handler , known as Middlewares.
//     console.log("Handling /user route");
//     next();
//   },
//   (req, res, next) => { // Middleware
//     console.log("1st Route Handler...");
//     next();
//   },
//   (req, res, next) => { // Response Handler - who send back the response to the client known as Response handler.
//     console.log("2nd Route Handler...");
//     res.send('Response 2 !!!');
//   },
// );

// app.listen(3000, () => {
//   console.log("started listening on Port Number 3000");
// });

// // Result - Response 1 !!! sent back to the client.

// // Steps of Execution - As soon as Express recieves the Request for /user , it will go to first request handler line no 559 with next(),
// // it will go to get request for same path /user, and one by one will pass through every MiDDLEWARE and finally comes at response handler,
// // line number 574 and sends back the response to the client back.

// NOTE : Express main job is to handle the request and send back the respons to the client as soon as possible.

//...........................................................................................................................

// Why do we need Middleware --- Real eg. (Bad code , as writing repetitive code of auth)

// const express = require("express");
// const app = express();

// app.get("/admin/getAllData", (req, res) => {
//   const token = "abdfafac"; // suppose the token code
//   const isAdminAuthorized = token === "abc"; // check auth logic

//   if (isAdminAuthorized) {
//     res.send("All data sent");
//   } else {
//     res.status(401).send("Unauthorized User!!"); // 401 : unauthorized error code
//   }
// });

// app.get("/admin/deleteUser", (req, res) => {
//   const token = "abc";
//   const isAdminAuthorized = token === "abc";

//   if (isAdminAuthorized) {
//     res.send("Deleted a user");
//   } else {
//     res.status(401).send("Unauthorized User!!"); // 401 : unauthorized error code
//   }
// });

// app.listen(3000, () => {
//   console.log("Server listened on Port Number 3000");
// });

// // Result -  http://localhost:3000/admin/deleteUser : Deleted a user
// //             http://localhost:3000/admin/getAllData : Unauthorized User!!

//.................................................................................................................

// // Actual Middleware Usage in More Optmized way --- Auth

// const express = require("express");
// const app = express();

// // this below route will be matched for all request - GET, POST, DELETE , PUT , PATCH

// app.use("/admin", (req, res, next) => { // this is my middleware which is responsible for checking the admin authorization.

//     console.log('checking the admin authorized or not...');

//     const token = "abc"; // suppose the token code
//   const isAdminAuthorized = token === "abc"; // check auth logic

//   if (!isAdminAuthorized) {
//     res.status(401).send("Unauthorized User!!");
//   } else {
//     next();
//   }
// });

// app.get('/user', (req, res) => { // this response handler will not call the above midleware, its just specific to admin related auth only.
//     res.send("sent user data...");
// })

// app.get("/admin/getAllData", (req, res) => {
//   res.send("All data sent");
// });

// app.get("/admin/deleteUser", (req, res) => {
//   res.send("Deleted a user");
// });

// app.listen(3000, () => {
//   console.log("Server listened on Port Number 3000");
// });

// // Output - All data sent will be sent back to the client.

//............................................................................................

// Enterprise Level optmised and clean Code for above --- ( by creating separate file and folder )

// const express = require("express");
// const app = express();

// const { adminAuth, userAuth } = require('./middlewares/auth');

// app.use("/admin", adminAuth);
// // app.use("/user", userAuth); // no need to write separate app.use() for single /user route handler.

// // Bz we have single route handler for /user, so auth middleware for user
// // i.e userAuth can be called directly by passing as a 2nd argument below.

// app.get("/user/data", userAuth, (req, res) => {
//   res.send("sent user data...");
// });

// app.get("/admin/getAllData", (req, res) => {
//   res.send("All data sent");
// });

// app.get("/admin/deleteUser", (req, res) => {
//   res.send("Deleted a user");
// });

// app.listen(3000, () => {
//   console.log("Server listened on Port Number 3000");
// });

// // Output -

// // If we make this request,  http://localhost:3000/user : Unauthorized User!! , sent back to client
// //                          http://localhost:3000/admin/getAllData : All data sent , sent back to client
// //                          http://localhost:3000/admin/deleteUser : Deleted a user , sent back to client

//...............................................................................................

// Error Handling ---

// const express = require('express');
// const app = express();

// app.use('/postUserData', (req, res) => {
//     throw new Error('user data error...'); // throws whole error with html code should be handle gracefully, not a proper way.
//     res.send('user data saved successfully');
// })

// app.listen(3000, () => {
//     console.log('server currently listening on port number 3000');
// });

// // Output - on hitting http://localhost:3000/postUserData - it will throw a random error with message - user data error...

//..........................................................................................................

// const express = require('express');
// const app = express();

// app.post('/postUserData', (req, res) => {
//     throw new Error('user data error...');
// })

// app.use('/', (err, req, res, next) => {  // Keep error wild card  '/' route handler at last.
//     if(err){
//         res.status(500).send('Something went wrong!!!'); // 500 is the error code , which we are handling gracefully.
//     }
// })

// app.listen(3000, () => {
//     console.log('server currently listening on port number 3000');
// });

// // Result - on hitting http://localhost:3000/postUserData :  Something went wrong!!!, will be sent back to the client.

//...................................................................................................................

// const express = require("express");
// const app = express();

// app.post("/postUserData", (req, res) => {
//   try {
//     throw new Error("user data error...");
//     res.send("user data saved successfully...");
//   } catch (err) {
//     res.status(500).send("Contact support team to resolve error...");
//   }
// });

// app.use('/', (err, req, res, next) => {
//     if(err){
//         res.status(500).send('Something went wrong!!!'); // 500 is the error code , which we are handling gracefully.
//     }
// })

// app.listen(3000, () => {
//   console.log("server currently listening on port number 3000");
// });

// // Result -

// // On hitting http://localhost:3000/postUserData - Contact support team to resolve error...

//.............................................................................................................

// NOTE for ERROR HANDLING : Whenever writing wild card '/' route for error handling always keep it at last, after
// all route handler, so that it tracks and handles the error gracefully.

// Try to use always try-catch for error handling for best practice but keep wild card error handling
// route handler at last for exceptional errors to handle.

//.............................................................................................................

// Learning of Database, Schema and Models ---

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.post("/signup", async (req, res) => {
//   // Dummy user data
//   const userData = {
//     firstName: "Manish",
//     lastName: "Jeena",
//     emailId: "manishjeena52@gmail.com",
//     password: "234@441",
//   };

//   // Created a new Instance of the User Model
//   const user = new User(userData);
//   console.log(user, "userdata");

//   try {
//     // Saving user data to the Database.
//     await user.save();

//     // Sending back response to the client after saved in DB.
//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("User not saved : " + err.message); // 400 error code :  Bad Request
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//.........................................................................................

// Make your Signup API dynamic to recieve data from the end user.

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.post("/signup", async (req, res) => {

//   console.log(req.body); // req.body recieves the body sent from Postman / Client.

//   // Created a new Instance of the User Model
//   const user = new User(req.body);

//   try {
//     // Saving user data to the Database.
//     await user.save();

//     // Sending back response to the client after saved in DB.
//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("User not saved : " + err.message); // 400 error code :  Bad Request
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//........................................................................................................................

// Demo of GET apis / user and / feed to fetch from DB and sending back to the client.

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.get("/user", async (req, res) => {
//   const userEmail = req.body.emailId; // getting user email passed from body of POSTMAN / client.
//   console.log(userEmail, "userEmail");

//   try {
//     const users = await User.find({ emailId: userEmail }); // find() will find all the User Model type of data in DB and return all the users matching with the passed email id in an array form.
//     if (users.length === 0) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send(users); // Return all the matching users to client / Postman if email id matched otherwise [] sent back.
//     }
//   } catch (err) {
//     res.status(500).send("Something went wrong!!");
//   }
// });

// app.get("/feed", async (req, res) => {
//   try {
//     const users = await User.find({}); // returns all the users data available in DB of type User Model
//     res.send(users);  // Sending all the users back to the client .
//   } catch (err) {
//     res.status(500).send("Something went wrong !!");
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//....................................................................................................................................

// Demo of findOne() ----------------

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.get("/user", async (req, res) => {
//   const userEmail = req.body.emailId;
//   try {
//     const user = await User.findOne({ emailId: userEmail }); // findOne() returns the oldest single document whichever matches and returns in an object form.
//     console.log(user, 'userlength')
//     if (!user) { // if user data not available after matching.
//       res.status(404).send("User not found.");
//     } else {
//       res.send(user);
//     }
//   } catch (err) {
//     res.status(500).send("Something went wrong!!!");
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//............................................................................................................................

// Demo of DELETE user API - To delete a user from DB. ( Model.findByIdAndDelete() )

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.delete("/user", async (req, res) => {
//   const userId = req.body.userId;
//   try {
//     // const deletedUser = await User.findByIdAndDelete({ _id: userId });
//     const deletedUser = await User.findByIdAndDelete(userId); // findByIdAndDelete() deletes the matched id document and returns the same object if matched and deleted , if not returns null
//     console.log(deletedUser, "deletedUser");

//     if (deletedUser) {
//       res.send("User deleted successfully");
//     } else {
//       res.status(404).send("User not found!!");
//     }
//   } catch (err) {
//     res.status(500).send("Internal server error!!!");
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//.......................................................................................................................

// Update a user data in DB --------------  Model.findByIdAndUpdate(id, update, options)

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.patch("/user", async (req, res) => {
//   const userId = req.body.userId;
//   const dataToUpdate = req.body;

//   try {
//     // const updatedUser = await User.findByIdAndUpdate({_id : userId}, dataToUpdate, {   // findByIdAndUpdate() takes 3 parameters i.e user/document id , updated Data and 3rd one optional.
//     //   returnDocument: "after",  // if returnDocument is 'after' , returns latest updated data or if its 'before' , returns previous data.
//     // });  [ OR  ]

//     const updatedUser = await User.findByIdAndUpdate(userId, dataToUpdate, {
//       // findByIdAndUpdate() takes 3 parameters i.e user/document id , updated Data and 3rd one optional.
//       returnDocument: "after", // if returnDocument is 'after' , returns latest updated data or if its 'before' , returns previous data.
//       runValidators: true, // runValidators used to switch on validate checks to run before updating in DB for the particular field
//                             // sent from client , BY Default runValidators is false.
//     });
//     console.log(updatedUser, "updatedUser");

//     if (!updatedUser) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send("User updated succesfully");
//     }
//   } catch (err) {
//     res.status(500).send("Update Failed " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//...............................................................................................................................

// Update Document with Model.findOneAndUpdate() ---

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json());

// app.patch("/user", async (req, res) => {
//   const emailId = req.body.emailId;
//   const dataToUpdate = req.body;

//   try {
//     const updatedUser = await User.findOneAndUpdate(
//       { emailId: emailId },
//       dataToUpdate,
//       {
//         // findOneAndUpdate() also takes 3 parameters i.e any Field id you can choose like emailID apart from normal mongoDB ID, updated Data and 3rd one optional.
//         returnDocument: "after",
//       },
//     );

//     if (!updatedUser) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send("User updated succesfully");
//     }
//   } catch (err) {
//     res.status(500).send("Update Failed " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//............................................................................................................................

// Demo of Validation of Fields in DB Schemas ---

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json());

// app.post("/signup", async (req, res) => {
//   const user = new User(req.body);

//   try {
//     await user.save();

//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("User not saved : " + err.message);
//   }
// });

// app.patch("/user", async (req, res) => {
//   const userId = req.body.userId;
//   const dataToUpdate = req.body;

//   try {
//     const updatedUser = await User.findByIdAndUpdate(userId, dataToUpdate, {
//       returnDocument: "after", // if returnDocument is 'after' , returns latest updated data or if its 'before' , returns previous data.
//       runValidators: true, // runValidators used to switch on validate for findByIdAndUpdate() and checks to run before updating in DB for the particular field
//       // sent from client , BY Default runValidators is false.
//     });
//     console.log(updatedUser, "updatedUser");

//     if (!updatedUser) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send("User updated succesfully");
//     }
//   } catch (err) {
//     res.status(500).send("Update Failed " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//........................................................................................................

// API level Validation and API body (each Field) Level Validation ---------------

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json());

// app.post("/signup", async (req, res) => {
//   const user = new User(req.body);

//   const allowedFields = ["firstName", "lastName", "emailId", "password"]; // required fixed fields for signup api

//   try {
//     const isAllFieldsAllowed = Object.keys(req.body).every((field) =>
//       allowedFields.includes(field),
//     );

//     if (!isAllFieldsAllowed) {
//       throw new Error("Cant sign up the user");
//     }
//     await user.save();

//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("User not saved : " + err.message);
//   }
// });

// app.patch("/user/:userId", async (req, res) => {
//   // /user/:userId - expecting the userId as a params
//   const userId = req.params.userId; // can get userId with req.params.userId.
//   const dataToUpdate = req.body;

//   const allowedUpdateFields = ["age", "gender", "photoUrl", "skills", "about"]; // fixed the fields for PATCH api to allow only these fields to update for the user document.

//   try {
//     // checking if All Body fields sent from client  / Postman matches the allowedUpdateFields.
//     const checkAllowedUpdateFields = Object.keys(dataToUpdate).every((field) =>
//       allowedUpdateFields.includes(field),
//     );

//     if (!checkAllowedUpdateFields) {
//       // if not allowed
//       throw new Error("Update not allowed.");
//     }

//     const updatedUser = await User.findByIdAndUpdate(userId, dataToUpdate, {
//       returnDocument: "after", // if returnDocument is 'after' , returns latest updated data or if its 'before' , returns previous data.
//       runValidators: true, // runValidators used to switch on validate for findByIdAndUpdate() and checks to run before updating in DB for the particular field
//       // sent from client , BY Default runValidators is false.
//     });
//     console.log(updatedUser, "updatedUser");

//     if (!updatedUser) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send("User updated succesfully");
//     }
//   } catch (err) {
//     res.status(400).send("Update Failed : " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//........................................................................................................

// Schema Level (Validator npm ) Library validations -----------------

// JUST DEMO to RUN ------------

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");

// const app = express();

// app.use(express.json());

// app.post("/signup", async (req, res) => {
//   const user = new User(req.body);

//   const allowedFields = ["firstName", "lastName", "emailId", "password"]; // required fixed fields for signup api

//   try {
//     const isAllFieldsAllowed = Object.keys(req.body).every((field) =>
//       allowedFields.includes(field),
//     );

//     if (!isAllFieldsAllowed) {
//       throw new Error("Cant sign up the user");
//     }
//     await user.save();

//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("User not saved : " + err.message);
//   }
// });

// app.patch("/user/:userId", async (req, res) => {
//   // /user/:userId - expecting the userId as a params
//   const userId = req.params.userId; // can get userId with req.params.userId.
//   const dataToUpdate = req.body;

//   const allowedUpdateFields = ["age", "gender", "photoUrl", "skills", "about"]; // fixed the fields for PATCH api to allow only these fields to update for the user document.

//   try {
//     // checking if All Body fields sent from client  / Postman matches the allowedUpdateFields.
//     const checkAllowedUpdateFields = Object.keys(dataToUpdate).every((field) =>
//       allowedUpdateFields.includes(field),
//     );

//     if (!checkAllowedUpdateFields) {
//       // if not allowed
//       throw new Error("Update not allowed.");
//     }

//     const updatedUser = await User.findByIdAndUpdate(userId, dataToUpdate, {
//       returnDocument: "after", // if returnDocument is 'after' , returns latest updated data or if its 'before' , returns previous data.
//       runValidators: true, // runValidators used to switch on validate for findByIdAndUpdate() and checks to run before updating in DB for the particular field
//       // sent from client , BY Default runValidators is false.
//     });
//     console.log(updatedUser, "updatedUser");

//     if (!updatedUser) {
//       res.status(404).send("User not found.");
//     } else {
//       res.send("User updated succesfully");
//     }
//   } catch (err) {
//     res.status(400).send("Update Failed : " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//....................................................................................................

// Validation of Data and Encypting password with brcypt npm library -----------

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");
// const { validateSignupData } = require("./utils/validation");
// const bcrypt = require("bcrypt");

// const app = express();

// app.use(express.json()); // this express middleware i.e json() helps to convert the JSON Object to JS Object and set it inside req.body directly.s

// app.post("/signup", async (req, res) => {
//   try {
//     const { firstName, lastName, emailId, password } = req.body;

//     // 1. Validation of data.
//     validateSignupData(req); // checking the request body if all data safe and correct.

//     // 2. Encrypt the user password before saving in DB for better security.
//     const hashedPassword = await bcrypt.hash(password, 10); // once password is encrypted cant decrypt it.

//     console.log(hashedPassword, "hashedPassword");

//     const user = new User({
//       firstName,
//       lastName,
//       emailId,
//       password: hashedPassword, // saving password in hash form in DB.
//     });

//     await user.save();

//     res.send("User added successfully.");
//   } catch (err) {
//     res.status(400).send("Error : " + err.message); // 400 error code :  Bad Request
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//............................................................................................................................

// Created Login API with validation checks -----------

// const express = require("express");
// const { connectDB } = require("./config/database");
// const User = require("./models/user");
// const bcrypt = require("bcrypt");

// const app = express();

// app.use(express.json());

// app.post("/login", async (req, res) => {
//   try {
//     const { emailId, password } = req.body;

//     // checking the email id entered by end user is saved in DB or not [OR] valid email id or not.
//     const user = await User.findOne({ emailId: emailId }); // returns user object from DB if available.

//     console.log(user, "userData");  

//     // If Invalid email ID.
//     if (!user) {
//       throw new Error("Invalid credentials");
//     }

//     // Check if password entered by user is valid password , by comparing with saved hash in DB for same above valid email id.
//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     // If password valid --
//     if (isPasswordValid) {
//       res.send("Login successfull!!");
//     } else {
//       throw new Error("Invalid credentials");
//     }
//   } catch (err) {
//     res.status(400).send("Error : " + err.message);
//   }
// });

// // Once Database is connected successfully , then only we will listen to PORT.
// connectDB()
//   .then(() => {
//     console.log("Successfully connected to the Database...");

//     app.listen(3212, () => {
//       console.log("Server Listening on Port Number 3212");
//     });
//   })
//   .catch((err) => {
//     console.log("DB connection Failed!!!");
//   });

//.......................................................................................................................
