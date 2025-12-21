const express=require('express');
const mongoose=require('mongoose');

const customerSchema=new mongoose.Schema({
    full_name:{
        type:String,
        required:true
    },
    phone_no:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:false
    },
    lead_type:{
        type:String,
        enum:["Buying",'Selling',"Renting","Investment"],
        required:true
    },
    property_type:{
        type:String,
        enum:["Plot","Appartment","Commercial","Shop","Office","House"],
        required:true
    },
    property_size:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    budget_range:{
        min:{
            type:Number,
            required:true
        },
        max:{
            type:Number,
            required:true
        }
    },
    purpose:{
        type:String,
        enum:["Personal Use","Investment","Rental Income","Commercial Use"]
    },
    detailed_req:{
        type:String,
        required:true
    },
    urgency:{
        type:String,
        enum: ['High', 'Medium', 'Low', 'Just exploring'],
        required:true
    },
    prefer_contact:{
        type:String,
        enum:["Whatsapp","Call","Email","SMS"]
    },
    best_time_to_contact:{
        type:String,
        enum:["Morning","Afernoon","Evening","Any Time"]
    }
})

const customerModel=mongoose.model('customerModel',customerSchema);

module.exports=customerModel;