import fs from 'fs';

export function getJsonData(fileP1ath : string){
    const filePath = 'src/data/user.json';
    console.log(filePath);
const userdata = fs.readFileSync(filePath,'utf-8');
const userJsonData = JSON.parse(userdata);
console.log(userJsonData);
return userJsonData;
}