const express=require("express")
// const cusot=require("../models/customerModel")
const axios=require('axios');
const customerModel=require("../models/customerModel")
const {body,validationResult}=require("express-validator");
const validationCustomerForm=[
    body('full_name').notEmpty().withMessage("Full Name is required"),
    body("phone_no").notEmpty().withMessage("Phone Number is required").isLength({min:11,max:11}).withMessage("Phone Number must be 11 digits"),
    body("email").notEmpty().withMessage("Phone Number is required").isEmail().withMessage("Invalid Email Address"),
    body("lead_type").notEmpty().withMessage("Lead Type is required").isIn(["Buying","Selling","Renting","Investment"]).withMessage("Invalid Lead Type"),
    body("property_type").notEmpty().withMessage("Property Type is required").isIn(["House","Plot","Appartment","Commercial","Shop","Office"]).withMessage("Invalid Property Type"),
    body("property_size").notEmpty().withMessage("Property Size is required").isNumeric().withMessage("Property Size must be a number"),
    body("location").notEmpty().withMessage("Location is required"),
    body("budget_range.min").notEmpty().withMessage("Minimum budget is required").isNumeric().withMessage("Minimum budget must be a number"),
    body("budget_range.max").notEmpty().withMessage("Maximum budget must be a number"),
    body("purpose").notEmpty().withMessage("Purpose is required").isIn(["Personal Use","Investment","Rental Income","Commercial Use"]).withMessage("Invalid Purpose"),
    body("detailed_req").notEmpty().withMessage("Detailed Requirement is required"),
    body("urgency").notEmpty().withMessage("Urgency is required").isIn(['High', 'Medium', 'Low', 'Just exploring']).withMessage("Invalid Urgency"),
    body("prefer_contact").notEmpty().withMessage("Preferred Contact Method is required").isIn(["Whatsapp","Call","Email","SMS"]).withMessage("Invalid Contact Method"),
    body("best_time_to_contact").notEmpty().withMessage("Best Time to Contact is requried").isIn(["Morning","Afernoon","Evening","Any Time"]).withMessage("Invalid Time to Contact"),


]
const fillCustomerForm=async(req,res)=>{
    try{
        const result=validationResult(req)
        if(!result.isEmpty()){
            return res.status(400).json({errors:result.array()})
        }
        
        else{
            const newCustomer=await customerModel.create(req.body);
            res.status(201).json({message:"Customer Form Filled Successfully",data:newCustomer})
        }        

    }
    catch(err){
        res.status(500).json({message:"Internal Server Error"})

    }
}
const submitInquiry=async(req,res)=>{
    try{
        console.log(req.body); // debug, request aa rahi hai ya nahi

        const result=validationResult(req)
        if(!result.isEmpty()){
            return res.status(400).json({errors:result.array()})
        }

        const n8nRes = await axios.post(
            "http://localhost:5678/webhook/submit-inquiry",
           
            req.body,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        // SAVE TO DB -----
        const newCustomer = await customerModel.create(req.body);

        // SEND BACK RESPONSE -----
        return res.status(200).json({
            message: "Inquiry Submitted Successfully",
            n8n: n8nRes.data,
            customer: newCustomer
        });

    }
    catch(err){
        res.status(500).json({message:"Internal Server Error"})

    }

}

module.exports={fillCustomerForm,validationCustomerForm,submitInquiry}