const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const BloodSchema = new Schema({
  bloodType: { type: String, required: true },
  donationDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["available", "used"], default: "available" },
  donor: { type: Schema.Types.ObjectId, ref: "Donor", required: true },
  bloodbank: { type: Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

const User = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  address: { type: String },
  ownership: { type: String },
  license_no: { type: String },
  bank_status: { type: String },
  bank_owner: { type: String },
  bank_owner_email: { type: String, sparse: true },
  license_date: { type: Date },
  license_validity: { type: Date },
  phone: { type: String, required: true },
  gender: { type: String },
  bank_owner_phone: { type: String },
  status: {
    type: String,
    enum: ["requested", "pending", "approved", "rejected"],
    default: "requested",
  },
  manager_status: { type: String, enum: ["active", "in_active"] },
  role: { type: String, enum: ["bloodbank", "manager", "admin"] },
  profile_url: {
    type: String,
    default: "/upload/default/default_img_usage.jpg",
  },
  createdAt: { type: Date, default: Date.now },
});

const AdminAppoinmentSchema = new Schema({
  appoinment_date: { type: Date },
  appoinment_time: { type: String },
  location: { type: String },
  meeting_link: { type: String },
  meeting_type: { type: String },
  bank: { type: Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
});

const PatientSchema = new Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  name: { type: String },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  bloodType: { type: String, required: true },
  status: {
    type: String,
    enum: ["requested", "pending", "approved", "rejected"],
    default: "requested",
  },
  createdAt: { type: Date, default: Date.now },
  reason: { type: String },
  gender: { type: String },
  date_of_birth: { type: Date, required: true },
  get_blood_date: { type: Date },
  get_blood_time: { type: String },
  address: { type: String, required: true },
  city: { type: String },
  disease: { type: String, required: true },
  bank: { type: Schema.Types.ObjectId, ref: "User" },
  profile_url: {
    type: String,
    default: "/upload/default/default_img_usage.jpg",
  },
});

const DonorSchema = new Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  name: { type: String },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  bloodType: { type: String, required: true },
  status: {
    type: String,
    enum: ["requested", "pending", "approved", "rejected"],
    default: "requested",
  },
  createdAt: { type: Date, default: Date.now },
  last_donation_date: { type: Date },
  donation_date: { type: Date },
  donation_time: { type: String },
  date_of_birth: { type: Date, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  gender: { type: String },
  bank: { type: Schema.Types.ObjectId, ref: "User" },
  profile_url: {
    type: String,
    default: "/upload/default/default_img_usage.jpg",
  },
});

const ComplaintSchema = new Schema({
  complainant_email: { type: String, required: true },
  complainant_name: { type: String, required: true },
  complainant_phone: { type: String, required: true },
  type: {
    type: String,
    enum: ["bloodbank", "donor", "patient"],
  },
  status: {
    type: String,
    enum: ["resolved","pending", "unresolved"],
     default: "unresolved",
  },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const EventSchema = new Schema({
  title: { type: String, required: true },
  event_date: { type: Date, required: true },
  event_time: { type: String },
  event_type: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  bank: { type: Schema.Types.ObjectId, ref: "User" },
  donor: { type: Schema.Types.ObjectId, ref: "Donor" },
  patient: { type: Schema.Types.ObjectId, ref: "Patient" },
});

module.exports = {
  Blood: mongoose.model("Blood", BloodSchema),
  User: mongoose.model("User", User),
  Patient: mongoose.model("Patient", PatientSchema),
  Donor: mongoose.model("Donor", DonorSchema),
  Complaint: mongoose.model("Complaint", ComplaintSchema),
  Event: mongoose.model("Event", EventSchema),
  Appoinment: mongoose.model("Appoinment", AdminAppoinmentSchema),
};
