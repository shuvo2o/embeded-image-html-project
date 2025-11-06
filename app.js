import fs from 'fs';

fs.readFile("image/WhatsApp Image 2025-07-16 at 11.24.59 PM (1).jpeg", (err, data) => {
    if (err) {
        console.log("Error reading file ", err)
        return;
    }

    // console.log(data);
    // 
    const base64Image = data.toString('base64');
    // console.log("Base64 image:", base64Image);
    // data:[Mime type];[encoding],[data]
    const imgSrc = `data:image/jpeg;base64,${base64Image}`
    // create a html file
    const htmlContent = `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Embeded Image into HTML file</title>
    <style>
    body{
    text-align:center;
    margin:50px;
    }
    img{
    width:300px;
    border:2px solid red;
    border-radius: 10px;
    }
    </style>
</head>
<body>
    <h1>
    Embeded Image into HTML file
    </h1>
    <img src="${imgSrc}" alt="my pic">
</body>
</html>
    `

    // create html file using fsmodule
    fs.writeFile("index.html", htmlContent, (err)=>{
        console.log("Error writing a html file", err)
    })
    console.log("HTML file with Embeded Image Saved succesfully done")
})
