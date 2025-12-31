const fs=require('fs');
function writeFile(){
fs.writeFile('Abdu.txt','Hello Abdull', (error)=>{
    if(error) throw error;
    console.log("Saved");
});
}
module.exports=writeFile;