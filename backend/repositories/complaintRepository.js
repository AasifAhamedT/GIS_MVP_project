const db = require("../config/db");

const createComplaint = async (complaintData) => {

    const {
        title,
        description,
        category,
        latitude,
        longitude
    } = complaintData;

    const sql = `
        INSERT INTO complaints
        (title, description, category, latitude, longitude)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
        title,
        description,
        category,
        latitude,
        longitude
    ]);

    return result;
};

module.exports = {
    createComplaint
    
};


const getAllComplaints = async () => {

    const sql = `
        SELECT *
        FROM complaints
        ORDER BY created_at DESC
    `;

    const [rows] = await db.query(sql);

    return rows;
};

module.exports = {
    createComplaint,
    getAllComplaints
};

