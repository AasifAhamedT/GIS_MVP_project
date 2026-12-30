const complaintRepository = require("../repositories/complaintRepository");

const createComplaint = async (complaintData) => {

    const result = await complaintRepository.createComplaint(complaintData);

    return result;

};

module.exports = {

    createComplaint

};

const getAllComplaints = async () => {

    const complaints = await complaintRepository.getAllComplaints();

    return complaints;

};

module.exports = {

    createComplaint,
    getAllComplaints

};