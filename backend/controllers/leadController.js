const { leadModel } = require("../models/leadModel");

const sendResponseToAdmin=async(req,res)=>{
    try{
    const {data}=req.body;
    console.log('Received from n8n:', data);

    const lead=new leadModel(req.body);
    await lead.save();
    res.json({
        success: true,
        message: 'Lead saved successfully',
        lead:lead
      });

    }
    catch (err) {
        res.status(500).json({ success: false, error: err.message });
      }
}
module.exports={sendResponseToAdmin}