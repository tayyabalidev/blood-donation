const { request, response } = require('express')
const { Patient, User, Donor, Blood, Event } = require('../models/Models');
const { sendMail } = require('../utils/customMail');
const moment = require('moment')




// GET || Get all patients
const getAllPatients = async (request, response) => {
    const { page = 1, search, status, bloodType, gender } = request.query
    const limit = 15;
    const query = { bank: request.UserId };

    if (search) {
        query.$or = [
            { first_name: { $regex: search, $options: 'i' } },
            { last_name: { $regex: search, $options: 'i' } },
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
            { address: { $regex: search, $options: 'i' } }
        ];
    }
    if (status) query.status = status;
    if (gender) query.gender = gender;
    if (bloodType) query.bloodType = bloodType;

    try {
        const patients = await Patient.find(query).populate('bank').skip((page - 1) * limit).limit(limit);
        const totalPatients = await Patient.countDocuments(query);
        const totalPages = Math.ceil(totalPatients / limit);

        response.status(200).send({
            data: {
                success: true,
                patients,
                currentPage: page,
                totalPages,
                msg: 'Fetched patients successfully'
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        });
    }
};

// GET || get single patient
const getSinglePatient = async (request, response) => {
    const { patient_id } = request.params

    try {
        const patient = await Patient.findOne({ _id: patient_id, bank: request.UserId }).populate('bank')
        if (!patient) {
            response.status(400).send({
                data: {
                    success: false,
                    msg: 'Not Found, invalid id'
                }
            })
        }

        response.status(200).send({
            data: {
                success: true,
                patient,
                msg: 'Fetch patient Successfully'
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        })

    }
}

// Get patient history
const getPatientHistory = async (request, response) => {
    const { patient_email } = request.body;
    const notBank = await User.findOne({ _id: request.UserId });
    if (notBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This call for blood bank"
            }
        })
    }

    if (!patient_email) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "patient_email required"
            }
        })
    }

    try {
        const patient_history = await Patient.find({ email: patient_email, bank: request.UserId }).populate('bank');
        response.status(200).send({
            data: {
                success: true,
                patient_history,
                msg: "Fetch all history of this patient successfully"
            }
        })

    } catch (error) {
        console.log(error)
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })
    }
}

// GET || Get all donors
const getAllDonors = async (request, response) => {

    const { page = 1, search, status, bloodType, gender } = request.query

    const limit = 15;
    const query = { bank: request.UserId };

    if (search) {
        query.$or = [
            { first_name: { $regex: search, $options: 'i' } },
            { last_name: { $regex: search, $options: 'i' } },
            { name: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
            { address: { $regex: search, $options: 'i' } }
        ];
    }
    if (status) query.status = status;
    if (gender) query.gender = gender;
    if (bloodType) query.bloodType = bloodType;

    try {
        const donors = await Donor.find(query).populate('bank').skip((page - 1) * limit).limit(limit);
        const totalDonors = await Donor.countDocuments(query);
        const totalPages = Math.ceil(totalDonors / limit);

        response.status(200).send({
            data: {
                success: true,
                donors,
                currentPage: page,
                totalPages,
                msg: 'Fetch donors successfully'
            }
        })
    } catch (error) {
        console.log(error)
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        })

    }
}

// GET || Single donor
const getSingleDonor = async (request, response) => {
    const { donor_id } = request.params;

    try {
        const donor = await Donor.findOne({ _id: donor_id, bank: request.UserId }).populate('bank');
        if (!donor) {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: 'Not Found, invalid id'
                }
            });
        }

        return response.status(200).send({
            data: {
                success: true,
                donor,
                msg: 'Fetch donor Successfully'
            }
        });
    } catch (error) {
        console.log(error);
        return response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        });
    }
};


// Get single donor history
const getDonorHistory = async (request, response) => {
    const { donor_email } = request.body;
    const notBank = await User.findOne({ _id: request.UserId });
    if (notBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This call is for blood bank"
            }
        })
    }

    if (!donor_email) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "donor_email required"
            }
        })
    }
    try {
        const donation_history = await Donor.find({ email: donor_email, bank: request.UserId }).populate('bank');
        response.status(200).send({
            data: {
                success: true,
                donation_history,
                msg: "Fetch all history of this donor successfully"
            }
        })

    } catch (error) {
        console.log(error)
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })
    }
}


// DELETE || Delete Single patient
const deleteSinglePatient = async (request, response) => {
    const { patient_id } = request.params;

    if (!patient_id) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "patient_id is required field"
            }
        })
    }

    const checkBank = await User.findOne({ _id: request.UserId });

    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        })
    }

    const checkPatient = await Patient.findOne({ _id: patient_id });
    if (!checkPatient) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Patient Not found"
            }
        })
    }
    try {
        await Patient.findOneAndDelete({ _id: patient_id, bank: request.UserId })
        response.status(200).send({
            data: {
                success: true,
                msg: "Patient deleted successfully"
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })

    }
}

// DELETE || Delete Single donor
const deleteSingleDonor = async (request, response) => {
    const { donor_id } = request.params;

    if (!donor_id) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "donor_id is required field"
            }
        })
    }

    const checkBank = await User.findOne({ _id: request.UserId });

    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        })
    }

    const checkDonor = await Donor.findOne({ _id: donor_id });
    if (!checkDonor) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Donor Not found"
            }
        })
    }
    try {
        await Donor.findOneAndDelete({ _id: donor_id, bank: request.UserId })
        response.status(200).send({
            data: {
                success: true,
                msg: "Donor deleted successfully"
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })

    }
}

// POST || Reject the request of donor
const rejectDonorRequest = async (request, response) => {
    const { donor_id, email, reason } = request.body
    if (!donor_id || !email || !reason) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "donor_id, email and reason is required field"
            }
        })
    }

    const checkBank = await User.findOne({ _id: request.UserId });

    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        })
    }

    const checkDonor = await Donor.findOne({ _id: donor_id });

    if (!checkDonor) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Donor Not found"
            }
        })
    }

    if (checkDonor.status === 'rejected') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Request already rejected of this donor"
            }
        })
    }
    try {
        await Donor.findOneAndUpdate({ _id: donor_id, bank: request.UserId }, { status: 'rejected' })
        const messagePlain = `Hello ${email} your request for donation has been rejected by 
        ${checkBank?.name}
        because 
        ${reason}`;
        const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> your request for donation has been rejected by ${checkBank?.name} because</p>
                 <p><b>${reason}</b></p>
                `;
        sendMail(email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Donor's request rejected successfully"
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })

    }

}

// POST || Reject request of patient
const rejectPatientRequest = async (request, response) => {
    const { patient_id, email, reason } = request.body
    if (!patient_id || !email || !reason) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "patient_id, email and reason is required field"
            }
        })
    }

    const checkBank = await User.findOne({ _id: request.UserId });

    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        })
    }

    const checkPatient = await Patient.findOne({ _id: patient_id });

    if (!checkPatient) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Patient Not found"
            }
        })
    }

    if (checkPatient.status === 'rejected') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Already request rejected of this patient"
            }
        })
    }

    try {
        await Patient.findOneAndUpdate({ _id: patient_id, bank: request.UserId }, { status: 'rejected' })
        const messagePlain = `Hello ${email} your request for blood has been reject by ${checkBank?.name}
        because 
        ${reason}`;
        const messageHtml = `<p style="color:blue;">Hello <b>${email}</b> your request for blood has been rejected by <b>${checkBank?.name}</b> because</p>
                 <p><b>${reason}</b></p>
                `;
        sendMail(email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Patient's request rejected successfully"
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })

    }

}

// send mail of schedule to donor of getting blood
const sendScheduleToDonor = async (request, response) => {
    const { donor_id, schedule_date, schedule_time } = request.body;


    try {

        const checkBank = await User.findOne({ _id: request.UserId });
        if (checkBank.role !== 'bloodbank') {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: "This request is only for bloodbank"
                }
            });
        }

        const updateDonor = await Donor.findOneAndUpdate(
            { _id: donor_id, bank: request.UserId },
            {
                donation_date: schedule_date,
                status: 'pending',
                donation_time: schedule_time
            },
            { new: true }
        );

        if (!updateDonor) {
            return response.status(404).send({
                data: {
                    success: false,
                    msg: "Donor not found or does not belong to this blood bank"
                }
            });
        }
        const eventUser = await Donor.findById({ _id: donor_id })
        console.log(eventUser)
        const newEvent = new Event({
            title: `Take blood from ${eventUser?.name ? eventUser?.name : eventUser?.first_name ? `${eventUser?.first_name} ${eventUser?.last_name}` : ''}`,
            event_date: schedule_date,
            event_time: schedule_time,
            event_type: 'take_blood',
            bank: request.UserId,
            donor: donor_id,
        })
        await newEvent.save();

        const messagePlain = `Hello ${updateDonor?.email} your request for donation has been approved by ${checkBank?.name} 
        please visit hospital on ${moment(schedule_date).format('MMMM DD, YYYY')} at ${schedule_time} for donate your blood`;

        const messageHtml = `<p style="color:blue;">Hello <b>${updateDonor?.email}</b> your request for donation has been approved by <b>${checkBank?.name}</b> please visit hospital on</p>
                 <p><b>${moment(schedule_date).format('MMMM DD, YYYY')}</b> at ${schedule_time} for donate your blood</p>
                `;
        sendMail(updateDonor?.email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Schedule send to donor successfully",
                donor: updateDonor
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        });
    }
};


// Blood donation complete process
const donationCompleted = async (request, response) => {
    const { donor_id } = request.body;
    try {

        const checkBank = await User.findOne({ _id: request.UserId });
        if (checkBank.role !== 'bloodbank') {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: "This request is only for bloodbank"
                }
            });
        }

        const updateDonor = await Donor.findOneAndUpdate(
            { _id: donor_id, bank: request.UserId },
            { status: 'approved' },
            { new: true }
        );

        if (!updateDonor) {
            return response.status(404).send({
                data: {
                    success: false,
                    msg: "Donor not found or does not belong to this blood bank"
                }
            });
        }

        const newBlood = new Blood({
            bloodType: updateDonor?.bloodType,
            donor: donor_id,
            bloodbank: request.UserId,
        });

        await newBlood.save();

        const messagePlain = `Hello ${updateDonor?.email} Thank you for donating
         blood at ${checkBank?.name}`;

        const messageHtml = `<p style="color:blue;">Hello <b>${updateDonor?.email}</b> Thank you for donating blood at <b>${checkBank?.name}</b> </p>`;
        sendMail(updateDonor?.email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Blood donate successfully",
                donor: updateDonor
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        });
    }
}


// send schedule to patient 
const sendScheduleToPatient = async (request, response) => {
    const { patient_id, schedule_date, schedule_time } = request.body;



    try {

        const checkBank = await User.findOne({ _id: request.UserId });
        if (checkBank.role !== 'bloodbank') {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: "This request is only for bloodbank"
                }
            });
        }

        const updatePatient = await Patient.findOneAndUpdate(
            { _id: patient_id, bank: request.UserId },
            {
                get_blood_date: schedule_date,
                get_blood_time: schedule_time,
                status: 'pending'
            },
            { new: true }
        );

        if (!updatePatient) {
            return response.status(404).send({
                data: {
                    success: false,
                    msg: "Patient not found or does not belong to this blood bank"
                }
            });
        }
        const eventUser = await Patient.findById({ _id: patient_id })
        const newEvent = new Event({
            title: `Give blood to ${eventUser?.name ? eventUser?.name : eventUser?.first_name ? `${eventUser?.first_name} ${eventUser?.last_name}` : ''}`,
            event_date: schedule_date,
            event_time: schedule_time,
            event_type: 'donate_blood',
            bank: request.UserId,
            patient: patient_id
        })
        await newEvent.save();

        const messagePlain = `Hello ${updatePatient?.email} your request for blood has been approved by ${checkBank?.name} 
        please visit hospital on ${moment(schedule_date).format('MMMM DD, YYYY')}
        at ${schedule_time}
        to get the blood`;

        const messageHtml = `<p style="color:blue;">Hello <b>${updatePatient?.email}</b> your request for blood has been approved by <b>${checkBank?.name}</b> please visit hospital on</p>
                 <p><b>${moment(schedule_date).format('MMMM DD, YYYY')}
                 at ${schedule_time}
                 </b> to get the blood</p>
                `;
        sendMail(updatePatient?.email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Schedule send to patient successfully",
                patient: updatePatient
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        });
    }
};

// complete patient process
const completePatientProcess = async (request, response) => {
    const { patient_id, blood_id } = request.body;
    try {

        const checkBank = await User.findOne({ _id: request.UserId });
        if (checkBank.role !== 'bloodbank') {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: "This request is only for bloodbank"
                }
            });
        }

        const updatePatient = await Patient.findOneAndUpdate(
            { _id: patient_id, bank: request.UserId },
            { status: 'approved' },
            { new: true }
        );

        if (!updatePatient) {
            return response.status(404).send({
                data: {
                    success: false,
                    msg: "Patient not found or does not belong to this blood bank"
                }
            });
        }

        const use_Blood = await Blood.findOneAndUpdate(
            { _id: blood_id, bloodbank: request.UserId },
            { status: 'used' },
            { new: true }
        )


        const messagePlain = `Hello ${updatePatient?.email} successfully getting 
         blood from ${checkBank?.name}`;

        const messageHtml = `<p style="color:blue;">Hello <b>${updatePatient?.email}</b> successfully getting blood from <b>${checkBank?.name}</b> </p>`;
        sendMail(updatePatient?.email, messagePlain, messageHtml)
        response.status(200).send({
            data: {
                success: true,
                msg: "Patient got blood successfully",
                patient: updatePatient,
                blood_used: use_Blood
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        });
    }
}

// Get all bloods of this bank
const getAllBloods = async (request, response) => {
    const { page = 1, search } = request.query;
    const limit = 15;
    const query = { bloodbank: request.UserId };


    if (search) {
        query.$or = [
            { 'donor.name': { $regex: search, $options: 'i' } },
            { 'donor.email': { $regex: search, $options: 'i' } },
            { bloodType: { $regex: search, $options: 'i' } },
            { status: { $regex: search, $options: 'i' } },
        ];
    }

    try {
        const bloods = await Blood.find(query)
            .populate('donor').populate('bloodbank')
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
                msg: 'Fetch bloods successfully'
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        });
    }
};


// Get all events
const getAllEvents = async (request, response) => {
    const { start, end } = request.query;

    const checkBank = await User.findOne({ _id: request.UserId });
    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        });
    }

    try {
        const events = await Event.find({
            bank: request.UserId,
            event_date: {
                $gte: new Date(start),  // Greater than or equal to startDate
                $lte: new Date(end)      // Less than or equal to end
            }
        })
            .populate('donor', '-bank')
            .populate('patient', '-bank');

        response.status(200).send({
            data: {
                success: true,
                events,
                msg: 'Fetch events successfully'
            }
        });
    } catch (error) {
        console.log(error);
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        });
    }
};


// Delete single event

const deleteSingleEvent = async (request, response) => {
    const { event_id } = request.params;

    const checkBank = await User.findOne({ _id: request.UserId });
    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        });
    }

    try {
        await Event.findOneAndDelete({ bank: request.UserId, _id: event_id });

        response.status(200).send({
            data: {
                success: true,
                msg: 'Event Deleted Successfully'
            }
        })
    } catch (error) {
        console.log(error)
        response.status(500).send({
            data: {
                success: false,
                msg: 'Internal Server Error'
            }
        })

    }
}

// Delete Single blood

const deleteSingleBlood = async (request, response) => {
    const { blood_id } = request.params;

    if (!blood_id) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "blood_id is required field"
            }
        })
    }

    const checkBank = await User.findOne({ _id: request.UserId });

    if (checkBank.role !== 'bloodbank') {
        return response.status(400).send({
            data: {
                success: false,
                msg: "This request is only for bloodbank"
            }
        })
    }

    const checkBlood = await Blood.findOne({ _id: blood_id });
    if (!checkBlood) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "Blood Not found"
            }
        })
    }
    try {
        await Blood.findOneAndDelete({ _id: blood_id, bloodbank: request.UserId })
        response.status(200).send({
            data: {
                success: true,
                msg: "Blood deleted successfully"
            }
        })
    } catch (error) {
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        })

    }
}

// get dashboard bloodbank

const getDashboardData = async (request, response) => {
    try {
        const recentDonors = await Donor.find({ bank: request.UserId }).sort({ createdAt: -1 }).limit(10);
        // const recentPatients = await Patient.find().sort({ createdAt: -1 }).limit(5);
        // const totalPatientsCount = await Patient.countDocuments();
        // const totalDonorsCount = await Donor.countDocuments();
        // const totalBloodbanksCount = await User.countDocuments({ role: 'bloodbank' });
        const donorStatuses = ['rejected', 'requested', 'pending', 'approved'];
        const donorStatusCounts = await Promise.all(
            donorStatuses.map(status => Donor.countDocuments({ bank: request.UserId, status }))
        );

        response.status(200).send({
            success: true,
            data: {
                recentDonors,
                donorStatusCounts
            }
        });

    } catch (error) {
        console.error(error);
        response.status(500).send({
            success: false,
            message: 'Internal Server Error',
        });
    }
};


// Update blood bank 

const updateBloodbank = async (request, response) => {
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
        ownership

    } = request.body;

    if (!name || !email || !address || !phone) {
        return response.status(400).send({
            data: {
                success: false,
                msg: 'Name, Email, Address, Phone must require'
            }
        });
    }

    try {
        const userPreviousImage = await User.findById({ _id: request.UserId })

        const profileUrl = request.file ? `/upload/${request.file.filename}` : userPreviousImage?.profile_url;

        const updatedBloodBank = await User.findByIdAndUpdate({ _id: request.UserId }, {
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
            role: 'bloodbank',
            profile_url: profileUrl
        }, {
            new: true
        })


        response.status(201).send({
            data: {
                success: true,
                updatedBloodBank,
                msg: "Profile has been updated"
            }
        });
    } catch (error) {
        console.log("rrrreee", error)

        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error"
            }
        });

    }
}





module.exports = {
    updateBloodbank,
    getDashboardData,
    deleteSingleBlood,
    getPatientHistory,
    getDonorHistory,
    getAllPatients,
    getAllDonors,
    getSinglePatient,
    getSingleDonor,
    deleteSinglePatient,
    deleteSingleDonor,
    rejectDonorRequest,
    rejectPatientRequest,
    sendScheduleToDonor,
    donationCompleted,
    sendScheduleToPatient,
    completePatientProcess,
    getAllBloods,
    getAllEvents,
    deleteSingleEvent
}