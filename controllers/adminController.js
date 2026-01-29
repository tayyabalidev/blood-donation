const { request, response } = require("express");
const {
  User,
  Complaint,
  Patient,
  Donor,
  Blood,
  Appoinment,
} = require("../models/Models");
const { sendMail } = require("../utils/customMail");
const { hashPassword } = require("../utils/passwordHash");
const moment = require("moment");
const { getMonthIndex } = require("../utils/getMonth");

// Approve request to register blood bank
const approveBankregisterRequest = async (request, response) => {
  const { bloodbank_id } = request.params;
  const { name, email, password } = request.body;

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin or manager can approve request",
      },
    });
  }
  if (!password) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "password is required field",
      },
    });
  }

  const existingApproveBloodBank = await User.findOne({ _id: bloodbank_id });

  if (
    existingApproveBloodBank?.status === "approved" &&
    existingApproveBloodBank?.role === "bloodbank"
  ) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This bank is already approved bank",
      },
    });
  }

  try {
    const hashedPassword = await hashPassword(password);

    await User.findByIdAndUpdate(
      { _id: bloodbank_id },
      {
        status: "approved",
        role: "bloodbank",
        bloodbank_activation: "active",
        name,
        email,
        password: hashedPassword,
      }
    );

    const messagePlain = `Hello ${email} your request for blood bank registration has been Approved,`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> your request for blood bank registration has been approved , Click on link below to login <br/>
                <a href="http://localhost:5173/login" target="_blank">http://localhost:5173/login</a>
                </p>
                 <p>This is your password <b>${password}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);
    const userStatus = await User.findById({ _id: bloodbank_id });

    response.status(201).send({
      data: {
        success: true,
        user: userStatus,
        msg: "your request for blood bank registration has been Approved by Admin",
      },
    });
  } catch (error) {
    console.log(error);
    if (error) {
      response.status(500).send({
        data: {
          success: false,
          msg: "Internal Server Error",
        },
      });
    }
  }
};

// Reject request of blood bank
const rejectBloodBankRequest = async (request, response) => {
  const { bloodbank_id } = request.params;
  const { name, email, reason } = request.body;

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin or manager can reject request",
      },
    });
  }
  if (!reason) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Reason is require field",
      },
    });
  }

  try {
    const user = await User.findById({ _id: bloodbank_id });
    await User.findByIdAndUpdate(
      { _id: bloodbank_id },
      {
        status: "rejected",
        role: "bloodbank",
        name,
        email,
      }
    );

    const messagePlain = `Hello ${email} your request for blood bank registration has been rejected by admin,`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> your request for blood bank registration has been rejected by admin.</p>
                 <p>Because <b>${reason}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);

    response.status(201).send({
      data: {
        success: true,
        user,
        msg: "Request for blood bank registration has been Rejected by Admin",
      },
    });
  } catch (error) {
    console.log(error);
    if (error) {
      response.status(500).send({
        data: {
          success: false,
          msg: "Internal Server Error",
        },
      });
    }
  }
};

// Make appoinment with blood bank
const makeAppoinmentBloodBank = async (request, response) => {
  const {
    bloodbank_id,
    meeting_link,
    appoinment_date,
    appoinment_time,
    location,
    meeting_type,
  } = request.body;

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin or manager can make appoinemnt",
      },
    });
  }
  if (!bloodbank_id || !appoinment_date || !appoinment_time || !meeting_type) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "bloodbank_id , appoinment_date ,appoinment_time ,meeting_type is required field",
      },
    });
  }

  try {
    const checkStatus = await User.findById({ _id: bloodbank_id });
    if (checkStatus.status !== "approved") {
      await User.findByIdAndUpdate(
        { _id: bloodbank_id },
        {
          status: "pending",
        }
      );
    }

    const newAppoinment = new Appoinment({
      appoinment_date,
      appoinment_time,
      location,
      meeting_link,
      meeting_type,
      bank: bloodbank_id,
    });
    newAppoinment.save();
    const user = await User.findById({ _id: bloodbank_id });

    const messagePlain = `Hello ${
      user?.email
    } your request for blood bank registration has been check by admin, You have an appoinment with admin on ${moment(
      appoinment_date
    ).format("MMMM DD, YYYY")} at ${appoinment_time}for further process
         Note: Appoinment will be organize ${meeting_type}
         Address / Link : ${location}
         `;
    const messageHtml = `<p style="color:blue;">Hello <b>${
      user?.email
    }</b> your request for blood bank registration has been checked by admin. And you have an appoinemnt with admin on <b>${moment(
      appoinment_date
    ).format("MMMM DD, YYYY")}</b>
        at <b>${appoinment_time}</b>
        <br/>
        Note :  Appoinment will be organize <b>${meeting_type}</b> .
        Address / Link : ${location}
        </p>
                 </p>
                `;
    sendMail(user?.email, messagePlain, messageHtml);

    response.status(201).send({
      data: {
        success: true,
        user,
        msg: "Send Schedule for appoinment",
      },
    });
  } catch (error) {
    console.log(error);
    if (error) {
      response.status(500).send({
        data: {
          success: false,

          msg: "Internal Server Error",
        },
      });
    }
  }
};

// Get All appoinments
const getAllAppoinments = async (request, response) => {
  const {
    page = 1,
    appoinment_date,
    ignore_pagination,
    search,
  } = request.query;
  const limit = 15;
  const query = {};
  if (appoinment_date) query.appoinment_date = new Date(appoinment_date);

  try {
    const checkAdmin = await User.findOne({ _id: request.UserId });
    if (checkAdmin.role === "bloodbank") {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Only admin and manager can access to all appointments",
        },
      });
    }

    const searchQuery = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { phone: { $regex: search, $options: "i" } },
            { address: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    if (ignore_pagination) {
      const appointments = await Appoinment.find(query).populate({
        path: "bank",
        select: "-manager_status -bloodbank_activation",
        match: searchQuery,
      });
      return response.status(200).send({
        data: {
          success: true,
          appointments,
          ignore_pagination: true,
          msg: "Fetch appointments successfully",
        },
      });
    }

    const skip = (page - 1) * limit;

    const appointments = await Appoinment.find(query)
      .populate({
        path: "bank",
        select: "-manager_status -bloodbank_activation",
        match: searchQuery,
      })
      .skip(skip)
      .limit(limit);
    const filteredAppointments = appointments.filter(
      (appointment) => appointment.bank
    );
    const totalAppointments = await Appoinment.countDocuments(query);
    const totalPages = Math.ceil(totalAppointments / limit);

    return response.status(200).send({
      data: {
        success: true,
        appointments: filteredAppointments,
        currentPage: page,
        totalPages,
        msg: "Fetch appointments successfully",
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

// Delete an appoinment
const deleteSingleAppoinment = async (request, response) => {
  const { appoinment_id } = request.params;
  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can delete any appoinment",
      },
    });
  }
  try {
    await Appoinment.findByIdAndDelete({ _id: appoinment_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Appoinment deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Add Manager and send request

const addManager = async (request, response) => {
  const { name, email, password, phone, address, gender } = request.body;
  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can add manager",
      },
    });
  }

  if (!name || !email || !password || !phone) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Name, Email, password, phone is required field",
      },
    });
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Already register User",
      },
    });
  }

  try {
    const hashedPassword = await hashPassword(password);
    const newManager = new User({
      manager_status: "active",
      status: "approved",
      role: "manager",
      name,
      email,
      phone,
      address,
      gender,
      password: hashedPassword,
      bank_owner_phone: null,
    });
    await newManager.save();

    const messagePlain = `Hello ${email} you are adding as a manager by admin`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> you are adding as a manager by admin , Click on link below to login <br/>
                <a href="http://localhost:5173/login" target="_blank">http://localhost:5173/login</a>
                </p>
                 <p>This is your password <b>${password}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);

    response.status(201).send({
      data: {
        success: true,
        msg: "Added as manager by admin",
      },
    });
  } catch (error) {
    console.log(error);
    if (error) {
      response.status(500).send({
        data: {
          success: false,
          msg: "Internal Server Error",
        },
      });
    }
  }
};

// Get all banks
const getBloodBanks = async (request, response) => {
  const {
    page = 1,
    ignore_pagination,
    search,
    status,
    bloodbank_activation,
  } = request.query;
  const limit = 15;
  const query = { role: "bloodbank" };
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (status) query.status = status;
  if (bloodbank_activation) query.bloodbank_activation = bloodbank_activation;

  try {
    const notBank = await User.findOne({ _id: request.UserId });
    if (notBank.role === "bloodbank") {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Only admin and manager can access to all blood banks",
        },
      });
    }

    if (ignore_pagination === true) {
      const bloodbanks = await User.find(query, "-passwords");
      return response.status(200).send({
        data: {
          success: true,
          bloodbanks,
          ignore_pagination: true,
          msg: "Fetch blood banks successfully",
        },
      });
    }

    const bloodbanks = await User.find(query, "-passwords")
      .skip((page - 1) * limit)
      .limit(limit);
    const totalbloodbanks = await User.countDocuments(query);
    const totalPages = Math.ceil(totalbloodbanks / limit);

    return response.status(200).send({
      data: {
        success: true,
        bloodbanks,
        currentPage: page,
        totalPages,
        msg: "Fetch blood banks successfully",
      },
    });
  } catch (error) {
    console.log(error);
    return response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get single blood bank
const getSingleBloodBank = async (request, response) => {
  const { bloodbank_id } = request.params;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to any blood banks",
      },
    });
  }

  try {
    const monthlyDonors = await Donor.find({ bank: bloodbank_id }, "createdAt");
    const monthlyDonorCounts = new Array(12).fill(0);
    monthlyDonors.forEach((donor) => {
      const monthIndex = getMonthIndex(donor.createdAt);
      monthlyDonorCounts[monthIndex]++;
    });

    const monthlyPatients = await Patient.find(
      { bank: bloodbank_id },
      "createdAt"
    );
    const monthlyPatientsCount = new Array(12).fill(0);
    monthlyPatients.forEach((donor) => {
      const monthIndex = getMonthIndex(donor.createdAt);
      monthlyPatientsCount[monthIndex]++;
    });

    for (const month in monthlyPatientsCount) {
      if (monthlyPatientsCount[month] !== 0) {
        monthlyPatientsCount[month] = -monthlyPatientsCount[month];
      }
    }

    // Convert the object into an array
    const resultMonthlyPatients = [monthlyPatientsCount];

    const bloodbank = await User.findOne({ _id: bloodbank_id }, "-password");
    const bloodbank_bloods = await Blood.find({ bloodbank: bloodbank_id });

    const o_positive = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "O+",
    });
    const o_negative = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "O-",
    });

    const a_positive = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "A+",
    });
    const a_negative = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "A-",
    });

    const b_positive = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "B+",
    });
    const b_negative = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "B-",
    });

    const ab_positive = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "AB+",
    });
    const ab_negative = await Blood.countDocuments({
      bloodbank: bloodbank_id,
      bloodType: "AB-",
    });

    response.status(200).send({
      data: {
        success: true,
        bloodbank,
        bloodbank_bloods,
        o_positive,
        o_negative,
        a_positive,
        a_negative,
        b_positive,
        b_negative,
        ab_positive,
        ab_negative,
        bloodbank_monthly_donors: monthlyDonorCounts,
        bloodbank_monthly_patients: resultMonthlyPatients,
        msg: "Fetch blood bank successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get blood bank's donors
const getAllDonorsOfBloodBank = async (request, response) => {
  const { bloodbank_id } = request.params;
  const { page = 1, search, status, bloodType, gender } = request.query;

  const limit = 15;
  const query = { bank: bloodbank_id };
  if (search) {
    query.$or = [
      { first_name: { $regex: search, $options: "i" } },
      { last_name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (status) query.status = status;
  if (gender) query.gender = gender;
  if (bloodType) query.bloodType = bloodType;

  try {
    const checkAdmin = await User.findOne({ _id: request.UserId });
    if (checkAdmin.role === "bloodbank") {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Only admin and manager can access to all donor of any bank",
        },
      });
    }
    const skip = (page - 1) * limit;
    const bloodbank_donors = await Donor.find(query)
      .populate("bank")
      .skip(skip)
      .limit(limit);

    const totalDonors = await Donor.countDocuments(query);
    const requestedDonors = await Donor.countDocuments({
      status: "requested",
      bank: bloodbank_id,
    });
    const pendingDonors = await Donor.countDocuments({
      status: "pending",
      bank: bloodbank_id,
    });
    const approvedDonors = await Donor.countDocuments({
      status: "approved",
      bank: bloodbank_id,
    });
    const rejectDonors = await Donor.countDocuments({
      status: "rejected",
      bank: bloodbank_id,
    });
    const totalPages = Math.ceil(totalDonors / limit);

    return response.status(200).send({
      data: {
        success: true,
        requestedDonors,
        pendingDonors,
        approvedDonors,
        rejectDonors,
        bloodbank_donors,
        currentPage: page,
        totalPages,
        msg: "Fetch donors successfully",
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

// Get blood bank's Patients
const getAllPatientsOfBloodBank = async (request, response) => {
  const { bloodbank_id } = request.params;
  const { page = 1, search, status, bloodType, gender } = request.query;

  const limit = 15;
  const query = { bank: bloodbank_id };
  if (search) {
    query.$or = [
      { first_name: { $regex: search, $options: "i" } },
      { last_name: { $regex: search, $options: "i" } },
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (status) query.status = status;
  if (gender) query.gender = gender;
  if (bloodType) query.bloodType = bloodType;

  try {
    const checkAdmin = await User.findOne({ _id: request.UserId });
    if (checkAdmin.role === "bloodbank") {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Only admin and manager can access to all patients of any bank",
        },
      });
    }
    const skip = (page - 1) * limit;
    const bloodbank_Patients = await Patient.find(query)
      .populate("bank")
      .skip(skip)
      .limit(limit);

    const totalPatients = await Patient.countDocuments(query);
    const requestedPatients = await Patient.countDocuments({
      status: "requested",
      bank: bloodbank_id,
    });
    const pendingPatients = await Patient.countDocuments({
      status: "pending",
      bank: bloodbank_id,
    });
    const approvedPatients = await Patient.countDocuments({
      status: "approved",
      bank: bloodbank_id,
    });
    const rejectPatients = await Patient.countDocuments({
      status: "rejected",
      bank: bloodbank_id,
    });

    const totalPages = Math.ceil(totalPatients / limit);

    return response.status(200).send({
      data: {
        success: true,
        requestedPatients,
        pendingPatients,
        approvedPatients,
        rejectPatients,
        bloodbank_Patients,
        currentPage: page,
        totalPages,
        msg: "Fetch Patient successfully",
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

// Get all complaints
const getAllComplaints = async (request, response) => {
  const { page = 1, search } = request.query;
  const limit = 15;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all complaints",
      },
    });
  }

  try {
    // Build search query
    let searchQuery = {};
    if (search) {
      searchQuery = {
        $or: [
          { complainant_email: { $regex: search, $options: 'i' } },
          { complainant_phone: { $regex: search, $options: 'i' } },
          { complainant_name: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const complaints = await Complaint.find(searchQuery)
      .skip((page - 1) * limit)
      .limit(limit);

    const totalcomplaints = await Complaint.countDocuments(searchQuery);
    const totalPages = Math.ceil(totalcomplaints / limit);

    response.status(200).send({
      data: {
        success: true,
        complaints,
        currentPage: parseInt(page),
        totalPages,
        totalComplaints: totalcomplaints,
        msg: "Fetch complaints successfully",
      },
    });
  } catch (error) {
    console.error('Error in getAllComplaints:', error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete single complain
const deleteSingleComplain = async (request, response) => {
  const { complain_id } = request.params;
  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can delete any complaint",
      },
    });
  }
  try {
    await Complaint.findByIdAndDelete({ _id: complain_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Complain deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete all complains
const deleteAllComplains = async (request, response) => {
  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can delete any complaint",
      },
    });
  }
  try {
    await Complaint.deleteMany({});
    response.status(200).send({
      data: {
        success: true,
        msg: "Complaints deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Response to any complain
const complainResponse = async (request, response) => {
  const { description, email, complain_id } = request.body;
  if (!description || !email || !complain_id) {
    response.status(400).send({
      data: {
        success: false,
        msg: "Complain id, email and description is require field",
      },
    });
  }

  const notBloodBank = await User.findOne({ _id: request.UserId });
  if (notBloodBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can response any complaint",
      },
    });
  }
  try {
    const messagePlain = `Hello ${email} after check your complain , we took notice and here is the response
        ${description}`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> after check your complain , we took notice and here is the response,</p>
                 <p><b>${description}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);
    response.status(200).send({
      data: {
        success: true,
        msg: "Response send to mail",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Update Complain 
const updateComplain = async (request, response) => {
  const { complain_id, status } = request.body;

  if (!complain_id || !status) {
    return res.status(400).json({ error: 'Complaint ID and status are required.' });
  }

  const validStatuses = ["resolved", "pending", "unresolved"];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  try {
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      {_id : complain_id}, 
      { status: status }, 
      { new: true }
    );

    if (!updatedComplaint) {
      return response.status(404).send({
        data: {
          success:false,
          msg: 'Complaint not found.'
        }
        
      });
    }

    response.status(200).send({
      data: {
        success:true,
        msg: 'Complaint status updated successfully.',
        updatedComplaint
      }
    });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: 'Internal server error.' });
  }

}

// Remove Manager
const inActiveManager = async (request, response) => {
  const { manager_id, reason, email } = request.body;
  if (!manager_id || !reason || !email) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "reason, email, manager_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin?.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can remove any manager",
      },
    });
  }

  const checkManager = await User.findOne({ _id: manager_id });
  if (checkManager?.role !== "manager") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This is not a manager",
      },
    });
  }
  try {
    await User.findByIdAndUpdate(
      { _id: manager_id },
      { manager_status: "in_active", status: "reject" }
    );
    const messagePlain = `Hello ${email} you are removed from manager by admin
        because ${reason}`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> you are removed from manager by admin
        because</p>
                 <p><b>${reason}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);

    response.status(200).send({
      data: {
        success: true,
        msg: "Manager Remove successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

const activeManager = async (request, response) => {
  const { manager_id, email } = request.body;
  if (!manager_id) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "manager_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin?.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can activate any manager",
      },
    });
  }

  const checkManager = await User.findOne({ _id: manager_id });
  if (checkManager?.role !== "manager") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This is not a manager",
      },
    });
  }
  try {
    await User.findByIdAndUpdate(
      { _id: manager_id },
      { manager_status: "active", status: "approved" }
    );
    const messagePlain = `Hello ${email} you are now again activate by admin`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> you are now activate again by admin</p>
                
                `;
    sendMail(email, messagePlain, messageHtml);

    response.status(200).send({
      data: {
        success: true,
        msg: "Manager activate successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete manager
const deleteManager = async (request, response) => {
  const { manager_id } = request.params;
  if (!manager_id) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "manager_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });
  if (checkAdmin?.role !== "admin") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin can delete any manager",
      },
    });
  }

  const checkManager = await User.findOne({ _id: manager_id });
  if (checkManager?.role !== "manager") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This is not a manager",
      },
    });
  }
  try {
    await User.findByIdAndDelete({ _id: manager_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Manager deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get all managers
const getAllManagers = async (request, response) => {
  const { page = 1, search, manager_status, gender } = request.query;
  const limit = 15;

  const query = { role: "manager" };
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (gender) query.gender = gender;
  if (manager_status) query.manager_status = manager_status;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all managers",
      },
    });
  }

  try {
    const managers = await User.find(query, "-bloodbank_activation")
      .skip((page - 1) * limit)
      .limit(limit);
    const totalManagers = await User.countDocuments(query);
    const totalPages = Math.ceil(totalManagers / limit);

    response.status(200).send({
      data: {
        success: true,
        managers,
        currentPage: page,
        totalPages,
        msg: "Fetch managers successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get all patients
const getAllPatients = async (request, response) => {
  const { page = 1, search, status, bloodType, gender } = request.query;
  const limit = 15;

  const query = {};
  if (search) {
    query.$or = [
      { first_name: { $regex: search, $options: "i" } },
      { last_name: { $regex: search, $options: "i" } },
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (status) query.status = status;
  if (gender) query.gender = gender;
  if (bloodType) query.bloodType = bloodType;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all patients",
      },
    });
  }

  try {
    const patients = await Patient.find(query)
      .populate("bank")
      .skip((page - 1) * limit)
      .limit(limit);
    const totalPatient = await Patient.countDocuments(query);
    const totalPages = Math.ceil(totalPatient / limit);

    response.status(200).send({
      data: {
        success: true,
        patients,
        currentPage: page,
        totalPages,
        msg: "Fetch all patients successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get single patient
const getSinglePatient = async (request, response) => {
  const { patient_id } = request.params;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to any patients",
      },
    });
  }

  try {
    const patient = await Patient.findOne({ _id: patient_id }).populate("bank");

    response.status(200).send({
      data: {
        success: true,
        patient,
        msg: "Fetch  patient successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get all donors
const getAllDonors = async (request, response) => {
  const { page = 1, search, status, bloodType, gender } = request.query;
  const limit = 15;

  const query = {};

  if (search) {
    query.$or = [
      { first_name: { $regex: search, $options: "i" } },
      { last_name: { $regex: search, $options: "i" } },
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { address: { $regex: search, $options: "i" } },
    ];
  }
  if (status) query.status = status;
  if (gender) query.gender = gender;
  if (bloodType) query.bloodType = bloodType;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all patients",
      },
    });
  }

  try {
    const donors = await Donor.find(query)
      .populate("bank")
      .skip((page - 1) * limit)
      .limit(limit);
    const totalDonors = await Donor.countDocuments(query);
    const totalPages = Math.ceil(totalDonors / limit);

    response.status(200).send({
      data: {
        success: true,
        donors,
        currentPage: page,
        totalPages,
        msg: "Fetch all donors successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get Donor history
const getDonorHistory = async (request, response) => {
  const { donor_email } = request.body;
  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all donors history",
      },
    });
  }

  if (!donor_email) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "donor_email required",
      },
    });
  }
  try {
    const donation_history = await Donor.find({ email: donor_email }).populate(
      "bank"
    );
    response.status(200).send({
      data: {
        success: true,
        donation_history,
        msg: "Fetch all history of this donor successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get patient history
const getPatientHistory = async (request, response) => {
  const { patient_email } = request.body;
  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all patient's history",
      },
    });
  }

  if (!patient_email) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "patient_email required",
      },
    });
  }

  try {
    const patient_history = await Patient.find({
      email: patient_email,
    }).populate("bank");
    response.status(200).send({
      data: {
        success: true,
        patient_history,
        msg: "Fetch all history of this patient successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get single donor  in process
const getSingleDonor = async (request, response) => {
  const { donor_id } = request.params;

  const notBank = await User.findOne({ _id: request.UserId });
  if (notBank.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to any donr",
      },
    });
  }

  try {
    const donor = await Donor.findOne({ _id: donor_id }).populate("bank");

    response.status(200).send({
      data: {
        success: true,
        donor,
        msg: "Fetch  donor successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete single bank
const deleteSingleBank = async (request, response) => {
  const { bloodbank_id } = request.params;
  console.log(bloodbank_id);
  if (!bloodbank_id) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "bloodbank_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can remove any Bloodbank",
      },
    });
  }

  const checkManager = await User.findOne({ _id: bloodbank_id });
  if (checkManager.role !== "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This is not a bloodbank",
      },
    });
  }
  try {
    await User.findByIdAndDelete({ _id: bloodbank_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Bloodbank deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// INactivate bloodbank
const inActiveBloodBank = async (request, response) => {
  const { bloodbank_id } = request.params;
  const { reason, email } = request.body;
  if (!bloodbank_id || !reason || !email) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "reason, email, bloodbank_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can remove any Bloodbank",
      },
    });
  }

  const checkManager = await User.findOne({ _id: bloodbank_id });
  if (checkManager.role !== "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "This is not a bloodbank",
      },
    });
  }
  try {
    await User.findByIdAndUpdate(
      { _id: bloodbank_id },
      { bloodbank_activation: "in_active" }
    );
    const messagePlain = `Hello ${email} your bloodbank account has been blocked by admin
        because ${reason}`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b>  your bloodbank account has been blocked by admin
        because</p>
                 <p><b>${reason}</b></p>
                `;
    sendMail(email, messagePlain, messageHtml);

    response.status(200).send({
      data: {
        success: true,
        msg: "Bloodbank blocked successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete single patient
const deleteSinglePatient = async (request, response) => {
  const { patient_id } = request.params;

  if (!patient_id) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "patient_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can remove any patient",
      },
    });
  }

  const checkPatient = await Patient.findOne({ _id: patient_id });
  if (!checkPatient) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Patient Not found",
      },
    });
  }
  try {
    await Patient.findByIdAndDelete({ _id: patient_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Patient deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Delete single donor
const deleteSingleDonor = async (request, response) => {
  const { donor_id } = request.params;

  if (!donor_id) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "donor_id is required field",
      },
    });
  }

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can remove any donor",
      },
    });
  }

  const checkPatient = await Donor.findOne({ _id: donor_id });
  if (!checkPatient) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Donor Not found",
      },
    });
  }
  try {
    await Donor.findByIdAndDelete({ _id: donor_id });
    response.status(200).send({
      data: {
        success: true,
        msg: "Donor deleted successfully",
      },
    });
  } catch (error) {
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

// Get all bloods of this bank
const getAllBloodsAdmin = async (request, response) => {
  const { page = 1, search } = request.query;
  const limit = 15;
  const query = {};

  const checkAdmin = await User.findOne({ _id: request.UserId });

  if (checkAdmin.role === "bloodbank") {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Only admin and manager can access to all bloods",
      },
    });
  }

  if (search) {
    query.$or = [
      { "donor.name": { $regex: search, $options: "i" } },
      { "donor.email": { $regex: search, $options: "i" } },
      { bloodType: { $regex: search, $options: "i" } },
      { status: { $regex: search, $options: "i" } },
    ];
  }

  try {
    const bloods = await Blood.find(query)
      .populate("donor")
      .populate("bloodbank")
      .skip((page - 1) * limit)
      .limit(limit);
    const totalBloods = await Blood.countDocuments(query);
    const totalPages = Math.ceil(totalBloods / limit);

    response.status(200).send({
      data: {
        success: true,
        bloods,
        currentPage: page,
        totalPages,
        msg: "Fetch bloods successfully",
      },
    });
  } catch (error) {
    console.log(error);
    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

const getDashboardData = async (req, response) => {
  try {
    // Fetch recent donors and patients
    const recentDonors = await Donor.find().sort({ createdAt: -1 }).limit(5);
    const recentPatients = await Patient.find().sort({ createdAt: -1 }).limit(5);

    // Get total counts
    const totalPatientsCount = await Patient.countDocuments();
    const totalDonorsCount = await Donor.countDocuments();
    const totalBloodbanksCount = await User.countDocuments({ role: "bloodbank" });

    // Get monthly counts for bloodbanks, donors, and patients
    const currentYear = new Date().getFullYear();
    const bloodbanksMonthlyCount = Array(12).fill(0);
    const donorsMonthlyCount = Array(12).fill(0);
    const patientsMonthlyCount = Array(12).fill(0);

    // Get the counts for bloodbanks registered in each month
    const bloodbanks = await User.find({ role: "bloodbank", createdAt: { $gte: new Date(currentYear, 0, 1), $lt: new Date(currentYear + 1, 0, 1) } });
    bloodbanks.forEach(bloodbank => {
      const month = bloodbank.createdAt.getMonth(); // 0-11
      bloodbanksMonthlyCount[month]++;
    });

    // Get the counts for donors registered in each month
    const donors = await Donor.find({ createdAt: { $gte: new Date(currentYear, 0, 1), $lt: new Date(currentYear + 1, 0, 1) } });
    donors.forEach(donor => {
      const month = donor.createdAt.getMonth(); // 0-11
      donorsMonthlyCount[month]++;
    });

    // Get the counts for patients registered in each month
    const patients = await Patient.find({ createdAt: { $gte: new Date(currentYear, 0, 1), $lt: new Date(currentYear + 1, 0, 1) } });
    patients.forEach(patient => {
      const month = patient.createdAt.getMonth(); // 0-11
      patientsMonthlyCount[month]++;
    });

    // Status counts
    const bloodbankStatuses = ["rejected", "requested", "pending", "approved"];
    const bloodbankStatusCounts = await Promise.all(
      bloodbankStatuses.map((status) =>
        User.countDocuments({ role: "bloodbank", status })
      )
    );

    // Send response
    response.status(200).send({
      success: true,
      data: {
        recentDonors,
        recentPatients,
        totalPatientsCount,
        totalDonorsCount,
        totalBloodbanksCount,
        bloodbankStatusCounts,
        bloodbanksMonthlyCount,
        donorsMonthlyCount,
        patientsMonthlyCount,
      },
    });
  } catch (error) {
    console.error(error);
    response.status(500).send({
      success: false,
      message: "Internal Server Error",
    });
  }
};


const updateAdmin = async (request, response) => {
  const { name, email, phone } = request.body;
  console.log(name);
  console.log(email);
  console.log(phone);

  if (!name || !email || !phone) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Name, Email, Phone must require",
      },
    });
  }

  try {
    const userPreviousImage = await User.findById({ _id: request.UserId });

    const profileUrl = request.file
      ? `/upload/${request.file.filename}`
      : userPreviousImage?.profile_url;

    const updateProfile = await User.findByIdAndUpdate(
      { _id: request.UserId },
      {
        name,
        email,
        phone,
        profile_url: profileUrl,
      },
      {
        new: true,
      }
    );

    response.status(201).send({
      data: {
        success: true,
        updateProfile,
        msg: "Profile has been updated",
      },
    });
  } catch (error) {
    console.log("rrrreee", error);

    response.status(500).send({
      data: {
        success: false,
        msg: "Internal Server Error",
      },
    });
  }
};

module.exports = {
  updateAdmin,
  getDashboardData,
  deleteManager,
  getDonorHistory,
  getPatientHistory,
  inActiveBloodBank,
  approveBankregisterRequest,
  addManager,
  getBloodBanks,
  rejectBloodBankRequest,
  getSingleBloodBank,
  getAllComplaints,
  deleteSingleComplain,
  deleteAllComplains,
  complainResponse,
  inActiveManager,
  activeManager,
  getAllManagers,
  getAllPatients,
  getSinglePatient,
  getAllDonors,
  getSingleDonor,
  deleteSingleBank,
  deleteSingleDonor,
  deleteSinglePatient,
  getAllBloodsAdmin,
  makeAppoinmentBloodBank,
  getAllAppoinments,
  getAllDonorsOfBloodBank,
  getAllPatientsOfBloodBank,
  deleteSingleAppoinment,
  updateComplain
};
