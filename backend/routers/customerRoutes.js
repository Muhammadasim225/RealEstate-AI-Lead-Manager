const express=require('express');
const { validationCustomerForm, fillCustomerForm, submitInquiry } = require('../controllers/customerController');
const router=express.Router();
router.post("/fill-customer-form",validationCustomerForm,fillCustomerForm)
router.post("/submit-inquiry",validationCustomerForm,submitInquiry)

module.exports=router;