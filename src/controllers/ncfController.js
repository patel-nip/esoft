const {
    getAllNCFRanges,
    getNextNCF,
    createNCFRange,
} = require("../models/ncfRangeModel");

async function listNCFRanges(req, res) {
    try {
        const ranges = await getAllNCFRanges();
        res.json({ ranges });
    } catch (err) {
        console.error("List NCF ranges error:", err);
        res.status(500).json({ message: "Error fetching NCF ranges" });
    }
}

async function generateNCF(req, res) {
    try {
        const { ncf_type, branch } = req.body;

        if (!ncf_type) {
            return res.status(400).json({ message: "NCF type is required" });
        }

        const ncfCode = await getNextNCF(ncf_type, branch || 'MAIN');

        res.json({ ncf: ncfCode });
    } catch (err) {
        console.error("Generate NCF error:", err);
        res.status(400).json({ message: err.message || "Error generating NCF" });
    }
}

async function addNCFRange(req, res) {
    try {
        const { ncf_type, prefix, initial_number, last_number, branch } = req.body;

        if (!ncf_type || !prefix || !initial_number || !last_number) {
            return res.status(400).json({ message: "All NCF range fields are required" });
        }

        const rangeId = await createNCFRange({
            ncf_type,
            prefix,
            initial_number,
            last_number,
            branch: branch || 'MAIN',
        });

        res.status(201).json({ message: "NCF range created", rangeId });
    } catch (err) {
        console.error("Add NCF range error:", err);
        res.status(500).json({ message: "Error creating NCF range" });
    }
}

module.exports = {
    listNCFRanges,
    generateNCF,
    addNCFRange,
};
