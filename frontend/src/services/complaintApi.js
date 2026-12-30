import axios from "axios";

const API = "http://localhost:5000/api/complaints";

export const createComplaint = async (complaint) => {

    const response = await axios.post(

        API,

        complaint

    );

    return response.data;

};


export const getAllComplaints = async () => {

    const response = await axios.get(API);

    return response.data;

};



