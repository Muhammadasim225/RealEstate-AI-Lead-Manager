const express=require('express');
const mongoose=require('mongoose');

const leadSchema=new mongoose.Schema({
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
    },
    property_type:{
        type:String,
        enum:["Plot","Appartment","Commercial","Shop","Office","House"],
    },
    property_size:{
        type:Number,
    },
    location:{
        type:String,
    },
    budget_range:{
        min:{
            type:Number,
        },
        max:{
            type:Number,
        }
    },
    purpose:{
        type:String,
        enum:["Personal Use","Investment","Rental Income","Commeerical Use"]
    },
    detailed_req:{
        type:String,
    },
    urgency:{
        type:String,
        enum: ['High', 'Medium', 'Low', 'Just exploring'],
    },
    prefer_contact:{
        type:String,
        enum:["Whatsapp","Call","Email","SMS"]
    },
    best_time_to_contact:{
        type:String,
        enum:["Morning","Afernoon","Evening","Any Time"]
    },
    leadScore: {type:Number,required:true},
  leadType: {type:String,required:true},

  assignedAgent: {type:String,default:null},

  twilioResponse: {type:String},
},{ timestamps: true })

const leadModel=mongoose.model('leadModel',leadSchema);

module.exports={leadModel};