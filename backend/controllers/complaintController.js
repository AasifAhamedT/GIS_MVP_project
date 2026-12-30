const complaintService = require("../services/complaintService");

const createComplaint = async (req, res) => {

    try {

        const complaintData = req.body;

        const result = await complaintService.createComplaint(complaintData);

        res.status(201).json({

            message: "Complaint created successfully",

            complaintId: result.insertId

        });

    }

    catch(error){

        console.error(error);

        res.status(500).json({

            message:"Internal Server Error"

        });

    }

};

module.exports={

createComplaint

};


const getAllComplaints = async (req, res) => {

    try {

        const complaints = await complaintService.getAllComplaints();

        res.status(200).json(complaints);

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message: "Internal Server Error"

        });

    }

};

module.exports = {

    createComplaint,
    getAllComplaints

};

