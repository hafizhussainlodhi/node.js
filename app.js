// // // // aaj meri node.js start hogayi hai 14-2-2025
// // // // ye hai kese file ko import kerte hi ES5 ke tarike se
// // // // file ko read kerna sync style me chao to is ko async
// // // // bhi kersakhte ho readFile ye hogayi async
// // // const fs = require("fs");
// // // const filekaResult = fs.readFileSync("./index.html", "utf-8");
// // // console.log(filekaResult);

// // // // ab file ko write bhi kerna easy hai
// // // // file ke text ko update kerdena ga
// // // let writeFile = fs.writeFileSync(
// // //   "./index.html",
// // //   "Is text ko dobara update ker raha ho",
// // // );
// // // console.log(writeFile);

// // // // http server piece of a code jo aap ki machine me chalta hai
// // // // creating a simple web server
// // // http.createServer() → server banata
// // // req.url → route check karta
// // // res.end() → response bhejta
// // // listen() → port start karta
// // const http = require("http");
// // const server = http.createServer((req, res) => {
// //   console.log(req.url, "==>> ye hai request");

// //   if (req.url.startsWith('/dahiBaraye')) {
// //     if(req.url.includes("true")){
// //       res.end("Dahi Baraye Masale Wale")
// //     }else{
// //       // res.writeHead(404, {
// //       //   "content-type" : "text/html"
// //       // })
// //       res.end("dahi baraye false ki condtion me ")
// //     }
// //   }else{
// //     res.end("Soory Dahi item is not provided")
// //   }
// // });

// // server.listen(5000, "127.0.0.1", () => {
// //   console.log("Sab sahi chal raha hai koi masla nahi hai");
// // });
// let http = require("http");

// let server = http.createServer((req, res) => {
//   console.log(req.url);

//   if (req.url == "/dahibaraye") {
//     res.end("Ye rahi tumhari dahi baraye ki dish");
//   } else if(req.url == "/cholayeBatore"){
//     res.end("Ye lo tumhare cholye botareye");
//   }else if(req.url == "/nimko"){
//        res.end("Ye lo tumhare Nimko");

//   }else{
//    res.end("Item is not provided");

//   }
// });

// server.listen(8000, "127.0.0.1", () => {
//   console.log("mera server create hogaya hai");
// });

