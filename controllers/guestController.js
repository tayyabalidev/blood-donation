const { request, response } = require("express");
const { Donor, Patient, Complaint, User } = require("../models/Models");

// Apply to donate the blood
const applyAsDonor = async (request, response) => {
  const {
    first_name,
    last_name,
    phone,
    email,
    bloodType,
    last_donation_date,
    date_of_birth,
    address,
    city,
    bank,
  } = request.body;

  if (!first_name || !last_name || !email || !bloodType || !bank) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "first_name,last_name, Email, Blood Type and Bank is require field",
      },
    });
  }

  const existingBloodBank = await Donor.findOne({ email, bank });

  if (existingBloodBank) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "You have already requested for donation to this bank, You will allow for donation to this bank when previous request will be completed",
      },
    });
  }
  const profileUrl = request.file
    ? `/upload/${request.file.filename}`
    : "/upload/default/default_img_usage.jpg";

  try {
    const newDonor = new Donor({
      first_name,
      last_name,
      phone,
      email,
      bloodType,
      last_donation_date,
      date_of_birth,
      address,
      city,
      bank,
      profile_url: profileUrl,
    });

    await newDonor.save();

    response.status(201).send({
      data: {
        success: true,
        donor: newDonor,
        msg: "Applied Successfully for donation, We'll send you a mail for schedule of donation",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        error,
        msg: "Internal server error",
      },
    });
  }
};

// Apply to get the blood
const applyAsPatient = async (request, response) => {
  const {
    first_name,
    last_name,
    phone,
    email,
    bloodType,
    reason,
    date_of_birth,
    address,
    city,
    disease,
    bank,
  } = request.body;

  if (!first_name || !last_name || !email || !bloodType || !bank) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Name, Email, Blood Type and Bank is require field",
      },
    });
  }

  const existingBloodBank = await Patient.findOne({ email, bank });

  if (existingBloodBank) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "You have already requested for blood to this bank, You will allow for request to this bank when previous request will be completed",
      },
    });
  }

  const profileUrl = request.file.path
    ? `/upload/${request.file.filename}`
    : "/upload/default/default_img_usage.jpg";
  try {
    const newPatient = new Patient({
      first_name,
      last_name,
      phone,
      email,
      bloodType,
      reason,
      date_of_birth,
      address,
      city,
      disease,
      bank,
      profile_url: profileUrl,
    });

    await newPatient.save();

    response.status(201).send({
      data: {
        success: true,
        patient: newPatient,
        msg: "Applied Successfully for blood, We'll send you a mail for schedule to get the blood",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        error,
        msg: "Internal server error",
      },
    });
  }
};

// Submit Complain to admin
const submitComplain = async (request, response) => {
  const { email, description, name, role,phone } = request.body;
  if (!email || !description || !name || !role || !phone) {
    response.status(400).send({
      data: {
        success: false,
        message: "Sender Email, Name, Message , Type is required field",
      },
    });
  }

  try {
    const newComplain = new Complaint({
      complainant_email:email,
      complainant_name: name,
      complainant_phone:phone,
      message : description,
      type:role,
    });

    await newComplain.save();

    response.status(201).send({
      data: {
        success: true,
        msg: "your complain has beed send to admin",
      },
    });
  } catch (error) {
    response.status(400).send({
      data: {
        success: false,
        msg: "Error in submit complain",
      },
    });
  }
};



// get blood banks
const getActiveApprovedBloodbanks = async (request, response) => {
  const { address } = request.query;
  const query = {
    role: "bloodbank",
    status: "approved",
  };

  if (address) {
    query.address = { $regex: address, $options: "i" }; // Case-insensitive partial match
  }

  try {
    const bloodbanks = await User.find(query).select("_id name address");
    return response.status(200).send({
      data: {
        success: true,
        bloodbanks,
        msg: "Fetch active and approved bloodbanks successfully",
      },
    });
  } catch (error) {
    console.log("Error:", error);
    return response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// get blood banks
const getBloodbanksLocations = async (request, response) => {
  const query = {
    role: "bloodbank",
    status: "approved",
  };

  try {
    const locations = [];
    const available_locations = await User.find(query).select("address -_id");
    available_locations.forEach((obj) => {
      locations.push(obj?.address);
    });
    return response.status(200).send({
      data: {
        success: true,
        available_locations: locations,
        msg: "Fetch available locations successfully",
      },
    });
  } catch (error) {
    console.log("Error:", error);
    return response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

module.exports = {
  applyAsDonor,
  applyAsPatient,
  submitComplain,
  getActiveApprovedBloodbanks,
  getBloodbanksLocations,
};
