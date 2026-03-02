// Connection.js

const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise')
class Connection {
  constructor() {
    this.filePath = path.join(__dirname, 'arms.json');

    this.db = mysql.createPool({
host: '127.0.0.1',
    user: 'root',
    port: '3306',
    password: 'root',
    database: 'liam'
 });

// Next we need to create a connection to the database


  }
  readData() {
    const data = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data);

  }

   async getSqlConnection() {
    
    return await mysql.createConnection(this.dbConfig);
  }

  }


module.exports = Connection;



// const db = mysql.createConnection({
// host: '127.0.0.1',
//     user: 'root',
//     port: '3306',
//     password: 'root',
//     database: 'liam'
//  });

// // Next we need to create a connection to the database

// db.connect((err) =>{
//      if(err){
//         console.log("go back and check the connection details. Something is wrong.")
//     } 
//      else{
//         console.log('Looking good the database connected')
//     }
// })