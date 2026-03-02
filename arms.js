// Review.js
const Connection = require('./connection');
var fs = require('fs')
class Arm extends Connection {

  constructor() {
    super();
  }

  getAllArms() {
    return this.readData();
  }

 addNewArm(newArm){
   
    var cont = require('./arms.json')
    var myFile = JSON.stringify(this.filePath)
    fs.readFile(this.filePath, function readFileCallback(err, data){
     cont.push(newArm);
     myFile = JSON.stringify(cont, null, 4)
     fs.writeFile('./arms.json', myFile, 'utf8', function(){})
    })
  }

// From SQL
 
 
}

module.exports = Arm;