const nodemailer = require("nodemailer");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { request, response } = require("express");
const { User } = require("../models/Models");
const { comparePassword, hashPassword } = require("../utils/passwordHash");
const jwt = require("jsonwebtoken");
const { sendMail } = require("../utils/customMail");

const genAI = new GoogleGenerativeAI("AIzaSyAERd_6mhadIn97vvklXEc1kV1L5Di0cpI");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const createAi = async (req, res) => {
  const prompt = req.body.query;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  res.send({
    text,
  });
};

// Request to register blood bank
const requestRegisterBank = async (request, response) => {
  const {
    name,
    email,
    address,
    phone,
    bank_status,
    license_date,
    license_no,
    license_validity,
    bank_owner_email,
    bank_owner,
    bank_owner_phone,
    ownership,
    password,
  } = request.body;

  if (!name || !email || !address || !phone) {
    return response.status(400).send({
      data: {
        success: false,
        msg: "Name, Email, Address, Phone must require",
      },
    });
  }

  try {
    const existingBloodBank = await User.findOne({ email, status: "pending" });
    const existingApproveBloodBank = await User.findOne({
      email,
      status: "approved",
      role: "bloodbank",
    });

    if (existingBloodBank) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "You have already requested for registration",
        },
      });
    }
    if (existingApproveBloodBank) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Already Register , please login...",
        },
      });
    }
    const profileUrl = request.file
      ? `/upload/${request.file.filename}`
      : "/upload/default/default_img_usage.jpg";
    const newBloodBank = new User({
      name,
      email,
      address,
      ownership,
      license_no,
      bank_status,
      bank_owner,
      bank_owner_email,
      license_date,
      license_validity,
      phone,
      bank_owner_phone,
      role: "bloodbank",
      profile_url: profileUrl,
    });

    await newBloodBank.save();

    const messagePlain = `Hello ${email} your request for blood bank registration has been sent to admin , You'll receive mail soon for appoinment`;
    const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> your request for blood bank registration has been sent to admin , You'll receive mail soon for appoinment</p>`;
    sendMail(email, messagePlain, messageHtml);

    response.status(201).send({
      data: {
        success: true,
        newBloodBank,
        msg: "your request for blood bank registration has been sent to admin",
      },
    });
  } catch (error) {
    console.log("rrrreee", error);
    if (error.code === 11000) {
      response.status(400).send({
        data: {
          success: false,
          msg: "Email already exist",
        },
      });
    } else {
      response.status(500).send({
        data: {
          success: false,
          msg: "Internal Server Error",
        },
      });
    }
  }
};

//  Login User
const login = async (request, response) => {
  try {
    const { email, password } = request.body;
    //validation
    if (!email || !password) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Please provide email or password",
        },
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "email is not registerd",
        },
      });
    }

    if (user.role === "bloodbank") {
      if (user.status === "pending") {
        return response.status(400).send({
          data: {
            success: false,
            msg: "Cannot login request registration request is pending..",
          },
        });
      }

      if (user.status === "requested") {
        return response.status(400).send({
          data: {
            success: false,
            msg: "Cannot login request registration request is pending..",
          },
        });
      }

      if (user.status === "rejected") {
        return response.status(400).send({
          data: {
            success: false,
            msg: "Cannot login request registration  is rejected..",
          },
        });
      }
    }

    if (user.role === "manager") {
      if (user.manager_status === "in_active") {
        return response.status(400).send({
          data: {
            success: false,
            msg: "You are not active manager..",
          },
        });
      }
    }
    //password
    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Password is wrong",
        },
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "72h",
    });

    response.status(200).send({
      data: {
        success: true,
        msg: "Logged In successfully..",
        user,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    return response.status(500).send({
      success: false,
      message: "Error In Login Callcback",
      error,
    });
  }
};

// Forgot Password
const forgotPassword = async (request, response) => {
  try {
    const { email } = request.body;
    //validation
    if (!email || !password) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Please provide email or password",
        },
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "email is not registerd",
        },
      });
    }
    //password
    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Password is wrong",
        },
      });
    }
    if (user.status === "pending") {
      return response.status(400).send({
        data: {
          success: false,
          msg: "Cannot login request registration request is pending..",
        },
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "72h",
    });

    response.status(200).send({
      data: {
        success: true,
        msg: "Logged In successfully..",
        user,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    return response.status(500).send({
      success: false,
      message: "Error In Login Callcback",
      error,
    });
  }
};

module.exports = {
  createAi,
  requestRegisterBank,
  login,
};
