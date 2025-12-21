const express=require('express');
const { sendResponseToAdmin } = require('../controllers/leadController');
const router=express.Router();

router.post('/leads/save-twilio-response',sendResponseToAdmin)
module.exports=router;