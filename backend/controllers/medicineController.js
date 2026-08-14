const pool = require("../db");

// ================= ADD MEDICINE =================
exports.addMedicine = async (req, res) => {
    try {
        const {
            user_id,
            medicine_name,
            manufacturer,
            batch_number,
            expiry_date,
            quantity
        } = req.body;

        await pool.query(
            `INSERT INTO medicines
            (user_id, medicine_name, manufacturer, batch_number, expiry_date, quantity)
            VALUES ($1,$2,$3,$4,$5,$6)`,
            [
                user_id,
                medicine_name,
                manufacturer,
                batch_number,
                expiry_date,
                quantity
            ]
        );

        res.status(201).json({
            message: "Medicine Added Successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// ================= VIEW ALL MEDICINES =================
exports.getMedicines = async (req, res) => {
    try {

        const result = await pool.query(
            "SELECT * FROM medicines ORDER BY id ASC"
        );

        res.status(200).json(result.rows);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// ================= UPDATE MEDICINE =================
exports.updateMedicine = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            medicine_name,
            manufacturer,
            batch_number,
            expiry_date,
            quantity
        } = req.body;

        await pool.query(
            `UPDATE medicines
             SET medicine_name=$1,
                 manufacturer=$2,
                 batch_number=$3,
                 expiry_date=$4,
                 quantity=$5
             WHERE id=$6`,
            [
                medicine_name,
                manufacturer,
                batch_number,
                expiry_date,
                quantity,
                id
            ]
        );

        res.json({
            message: "Medicine Updated Successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

// ================= DELETE MEDICINE =================
exports.deleteMedicine = async (req, res) => {

    try {

        const { id } = req.params;

        await pool.query(
            "DELETE FROM medicines WHERE id=$1",
            [id]
        );

        res.json({
            message: "Medicine Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};