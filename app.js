
const fs = require("fs");
fs.writeFile('test.txt', 'this is my first file!','utf-8', (err) => {
    if (err) {
        console.log("Error:",err);
        return;
    }
    console.log("file created successfully");
    });