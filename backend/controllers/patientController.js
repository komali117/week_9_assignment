const Patient = require("../models/Patient");

// CREATE
exports.createPatient = async (req, res) => {
  try {
    const { name, age, gender, disease } = req.body;

    if (!name || !age || !gender || !disease) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const patient = await Patient.create({
      name,
      age,
      gender,
      disease,
      userId: req.user.id
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ message: "Failed to create patient" });
  }
};

// READ
exports.getPatients = async (req, res) => {
  try {
    const patients =
      req.user.role === "admin"
        ? await Patient.find()
        : await Patient.find({ userId: req.user.id });

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch patients" });
  }
};

// UPDATE
exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    if (
      req.user.role !== "admin" &&
      patient.userId.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    Object.assign(patient, req.body);
    await patient.save();

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

// DELETE
exports.deletePatient = async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Patient deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};
