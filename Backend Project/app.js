
const express=require('express');
const app=express();
const mongoose=require('mongoose');
const Listing = require('./models/listing');
const path = require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');

app.use(methodOverride("_method"))
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({extended:true}));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));



async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
main().then(()=>{
    console.log("Connected To Database");
}).catch((err)=>{
    console.log(err);
})


app.get('/',(req,res)=>{
    res.send("Hi , i am Root !");
})

//Index Route
app.get('/listings',async (req,res)=>{
const allListings=await Listing.find({});
res.render('listings/index',{allListings});
})

//New Route --> make sure to place this code before Show Route****
app.get('/listings/new',(req,res)=>{
    res.render('listings/new.ejs');
})

//Show Route (Read)
app.get('/listings/:id',async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render('listings/show.ejs',{listing});

})

//Create new listing
app.post('/listings',async (req,res)=>{

    let listing=req.body.listing;//We can simple store the object also (listing=req.body)
    const newListing=new Listing(listing);
    await newListing.save();
    res.redirect('/listings')
})

//Edit Form
app.get('/listings/edit/:id',async(req,res)=>{
    let {id}=req.params;
    let currListing=await Listing.findById(id);
    res.render('listings/edit.ejs',{currListing});
    
})

//Update Listing
app.put('/listings/:id',async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect('/listings');

})

//Delete Route
app.delete('/listings/:id',async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect('/listings');
})

app.listen(3000,()=>{
    console.log("App is listening on port 3000");
})

// app.get('/test',(req,res)=>{
//     const sampleListing = new Listing({
//         title: "Sample Listing",
//         description: "This is a sample listing for testing purposes.",
//         price: 100,
//         location: "Sample Location",
//         country: "Sample Country"
//     });
//     res.send("Test Route !");
//    } 
//  )


