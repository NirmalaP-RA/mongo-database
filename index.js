const express=require('express')
const mongodb= require('mongodb');
// const {MongoClient}= require('mongodb');
const { request } = require('http')
const server=express()
const dbconnection=require('./dbconfig/databaseConnection.js');
const { parse } = require('path');

// added for post method(to read json response) to get data from body and fom encode
// parse rquest of content-type-application/json
server.use(express.json());
// parse rqust of content-type-application/x-www-form-urlncoded\
server.use(express.urlencoded({extended:true}))



server.get('/',(request,response)=>{
    response.end('server is working fine')
})


//using get method:

//first way:async, await
// server.get('/add-category',async(request,response)=>{
//     // make this function async because of i want to save data for that i use await
//     const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code
//     const result=db.collection('categories').insertOne({name:'women'}) ;//we dont created databas or collection it will auto create
//     const output={
//         _status:true,
//         _message:'record created successfully!',
//         _data:result //null if you dont want to response
//     }
//     response.send(output);
// })

// server.get('/add-category',async(request,response)=>{
//     // make this function async because of i want to save data for that i use await
//     const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code
//     const result=await db.collection('categories').insertOne({name:'women'}) ;//we dont created databas or collection it will auto create
//     const output={
//         _status:true,
//         _message:'record created successfully!',
//         _data:result //null if you dont want to response
//     }
//     response.send(output);
// })

// second way:then, catch method(error handling)

server.get('/add-category',async(request,response)=>{
    // make this function async because of i want to save data for that i use await
    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code
    db.collection('categories').insertOne({
        name:request.query.category_name //value pass in parameter

 //we dont created databas or collection it will auto create
       }).then((result)=>{
    const output={
        _status:true,
        _message:'record created successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:null //null if you dont want to response
    }
    response.send(output);
    })
})
server.get('/view-category',async(request,response)=>{
    // make this function async because of i want to save data for that i use await
    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code
    db.collection('products').find().toArray()
    
    .then((result)=>{
        if(result.length>0){
    const output={
        _status:true,
        _message:'record fetch successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
}else{
     const output={
        _status:false,
        _message:'no record found!',
        _data:result //null if you dont want to response
    }
    response.send(output);
}
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:null //null if you dont want to response
    }
    response.send(output);
    })
})

// using post method:
// we have three option to to call post api in json
// if you use:
// react:seend data in json formate
// in react we use toformdata:data get through form and form-encode
server.post('/api/add-material',async(request,response)=>{
   // response.send(request.body) //whatever you want to send in thunder client body you will gt it
    // make this function async because of i want to save data for that i use await
    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code
    db.collection('materials').insertOne({
        name:request.body.name,//value pass in parameter
        order:request.body.order //in post method we use request.body while in get method we use request.query
 //we dont created databas or collection it will auto create
       }).then((result)=>{
    const output={
        _status:true,
        _message:'record created successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:null //null if you dont want to response
    }
    response.send(output);
    })
   
})
server.post('/api/view-material',async(request,response)=>{
  // make this function async because of i want to save data for that i use await
    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code

    // to make dynamic finding three condition condition
    if(request.body.name){
        var filter={
             name:'wooden'
        }
    //    console.log(request.body.name) ;
    }else{
        const filter={};
    }
    db.collection('materials').find(filter).toArray()
        // name:'wooden'//static condition added to find data from database,lets make it dynamic
 
    
    .then((result)=>{
        if(result.length>0){
    const output={
        _status:true,
        _message:'record fetch successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
}else{
     const output={
        _status:false,
        _message:'no record found!',
        _data:result //null if you dont want to response
    }
    response.send(output);
}
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:[] //null if you dont want to response
    }
    response.send(output);
    })  
})

// in put method you can also pass your id in url of thunder client if you dont want to send your 
// id as a parameter but you also have to change at the place of url in index.js file in update material likee:/:id 
// make it dynamic via id
// in react we used params heere also if you send any valuee into url then you have to use request.params
server.put('/api/update-material/:id',async(request,response)=>{
    // response.send(request.body) //whatever you want to send in thunder client body you will gt it
    // make this function async because of i want to save data for that i use await

    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code

    db.collection('materials').updateOne({
         
    _id:new mongodb.ObjectId(request.params.id) //other you can pass here .body at place of params
    },{
      $set:{ //$set is a key to update value on behalff id
     name:request.body.name,
     order:request.body.order
      }  
    //to update record
//     db.collection('materials').insertOne({
//         name:request.body.name,//value pass in parameter
//         order:request.body.order //in post method we use request.body while in get method we use request.query
//  //we dont created databas or collection it will auto create
      })
     .then((result)=>{
    const output={
        _status:true,
        _message:'record updated successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:null //null if you dont want to response
    }
    response.send(output);
    })
})
server.delete('/api/delete-material',async(request,response)=>{
   // response.send(request.body) //whatever you want to send in thunder client body you will gt it
    // make this function async because of i want to save data for that i use await

    const db=await dbconnection(); //it takes time to run so we use await here wait untill db connection done then executer next code

    db.collection('materials').deleteOne({
         
    _id:new mongodb.ObjectId(request.body.id)
    
    // },{
    //   $set:{ //$set is a key to update value on behalff id
    //  name:request.body.name,
    //  order:request.body.order
    //   }  
    //to update record
//     db.collection('materials').insertOne({
//         name:request.body.name,//value pass in parameter
//         order:request.body.order //in post method we use request.body while in get method we use request.query
//  //we dont created databas or collection it will auto create
      })
     .then((result)=>{
    const output={
        _status:true,
        _message:'record delete successfully!',
        _data:result //null if you dont want to response
    }
    response.send(output);
    }).catch(()=>{
const output={
        _status:false,
        _message:'something went wrong',
        _data:null //null if you dont want to response
    }
    response.send(output);
    })
})




server.listen('4000',()=>{
    console.log('server is working fine')
})




//http://localhost:4000/add-category?category_name=women  search this on browser

// get->request.query.name
// post->request.body.name
// post/put->url/value->request.params.id