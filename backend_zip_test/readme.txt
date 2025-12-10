database --- to store the user data ( book which maintain the records)

table ---- sql

json ---- mongodb

// steps to run the backend

1. unzip the folder i sent

2. open terminal and use npm install (to get the node_modules folder (which contains the prj packages)

3. replace the MONGO_URI in the .env file, (to get the mongo url , do sign up in the mongodb atlas)

  ----- in the password don't use special characters and numbers and capital letters 

  ------ use only small letters only

 ---- u can refer to this video ( https://youtu.be/SMXbGrKe5gM?si=YVp0DjcSOPa-ePL5 )

3. npm run dev --- to start backend

note : both frontend and backend should started

to use the crud in api -- we have to use this methods (functions)

create ---- post

read ---- get

update ---- put/patch

delete ---- delete

// api routes to call for authentication

1. to the register (  http://localhost:5000/api/auth/register ) --- post method --- pass only username and password

2. to login (  http://localhost:5000/api/auth/login ) --- post method


// api routes to call for the crud todos

1. to get all todos --- http://localhost:5000/api/todo  --- get method

2. to get one specific todo ----- http://localhost:5000/api/todo/:id --- get method

3. to create todo --- http://localhost:5000/api/todo/ --- post method

4. to delete specific todo --- http://localhost:5000/api/todo/:id --- delete method

5. to delete all todos --- http://localhost:5000/api/todo/ --- delete method

6. to update the todo ---- http://localhost:5000/api/todo/:id  --- put method