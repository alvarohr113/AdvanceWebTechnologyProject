const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
require('dotenv').config();

app.use(express.json());
app.use(cors());

//Connection with the database mongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Failed to connect to MongoDB", err));


//API Creation
app.get("/",(req,res)=>{
    res.send("Express is running")
})

//Image Storage Engine

const storage = multer.diskStorage({
    destination: './upload/images',
    filename:(req,file,cb) =>{
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({storage:storage})

//Creating upload for images(endpoint)
app.use('/images',express.static('upload/images'))
app.post("/upload",upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})

//Schema for products

const Product = mongoose.model("Product",{
    id:{
        type: Number,
        required: true,
    },
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    new_price:{
        type:Number,
        required:true,
    },
    old_price:{
        type:Number,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now,
    },
    available:{
        type:Boolean,
        default:true
    },
})

app.post('/addproduct',async (req,res) =>{
    let products = await Product.find({});
    let id;
    if(products.length>0)
    {
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id+1;
    }else
    {
        id=1;
    }
    const product = new Product({
        id:id,
        name:req.body.name,
        image:req.body.image,
        category:req.body.category,
        new_price:req.body.new_price,
        old_price:req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log("Saved");
    res.json({
        success:true,
        name:req.body.name,
    })
})

//Creating API for deleting products

app.post('/removeproduct',async (req,res) =>{
    await Product.findOneAndDelete({
        id:req.body.id
    });
    console.log("Removed");
    res.json({
        success:true,
        name:req.body.name
    });
})

//Creating API for getting all products

app.get('/allproducts',async (req,res) =>{
    let products = await Product.find({});
    console.log("All products fetched");
    res.send(products);
})
//User-schema
const Users = mongoose.model('Users',{
    name:{
        type:String,
    },
    email:{
        type:String,
        unique:true,
    },
    password:{
        type:String,
    },
    address:{
        type:String,
    },
    cartData:{
        type:Object,
    },
    date:{
        type:Date,
        default:Date.now,
    }
})

//Creating Registation endpoint
app.post('/signup',async (req,res) =>{
    let check = await Users.findOne({email:req.body.email});
    if(check){
        return res.status(400).json({
            success:false,
            error:"Ya existe usuario con este correo"
        })
    }
    let cart = { };
    for (let i = 0; i < 300; i++) {
        cart[i] = 0;
    }
    const user = new Users({
        name:req.body.username,
        email:req.body.email,
        password:req.body.password,
        address:req.body.address,
        cartData:cart,
    })

    await user.save();

    const data = {
        user:{
            id:user.id
        }
    }

    const token = jwt.sign(data,'secret_password');
    res.json({
        success:true,
        token
    })
})

//Creando en login puntodeaccesso
app.post('/login',async (req,res) =>{
    let user = await Users.findOne({email:req.body.email});
    if(user){
        const passCompare = req.body.password === user.password;
        if(passCompare)
        {
            const data = {
                user:{
                    id:user.id
                }
            }

            const token = jwt.sign(data,'secret_password');
            res.json({success:true,token})
        }else
        {
            res.json({
                success:false,
                error:"Contra no valida"
            })
        }
    }
    else
    {
        res.json({
            success:false,
            error:"Usuario incorrecto"
        })
    }
})

//Creating endpoint for newcollection data
app.get('/newcollections',async (req,res)=>{
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("NewCollection Fetched");
    res.send(newcollection);
})

//Creating endpoint for popular in women
app.get('/popularinwomen',async (req,res)=>{
    let products = await Product.find({category:"women"});
    let popularinwomen = products.slice(0,4);
    console.log("Popular in women Fetched");
    res.send(popularinwomen);
})

//creating middelware to fetch user
    const fetchUser = async (req,res,next) =>{
        const token = req.header('auth-token');
        if(!token){
            res.status(401).send({errors:"Use valid token"})
        }
        else{
            try{
                const data = jwt.verify(token,'secret_password');
                req.user = data.user;
                console.log('Decoded user:', req.user);
                next();
            }catch(error){
                res.status(401).send({errors:"Use valid token"})
            }
        }
    }

//creating adding products endpoint
app.post('/addtocart',fetchUser,async (req,res)=>{
    console.log("added",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    userData.cartData[req.body.itemId] += 1
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
    res.send("Added")

})

//creating remove products endpoint
app.post('/removefromcart',fetchUser,async (req,res)=>{
    console.log("removed",req.body.itemId);
    let userData = await Users.findOne({_id:req.user.id});
    if( userData.cartData[req.body.itemId] >0)
    userData.cartData[req.body.itemId] -= 1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
    res.send("Removed")

})

//creating getcart endpoint
app.post('/getcart',fetchUser,async(req,res)=>{
    console.log("getCart");
    let userData = await Users.findOne({_id:req.user.id});
    res.json(userData.cartData);
})

app.listen(port,(error) => {
    if(!error)
    {
        console.log("Server Running on Port: "+port)
    }else
    {
        console.log("Error: "+error)
    }
})