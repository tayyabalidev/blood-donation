const { User } = require("../models/Models");
const { comparePassword, hashPassword } = require("../utils/passwordHash");

const changePassword = async (request, response) => {

    try {
        const { password, confirmPassword, newPassword } = request.body
        const user = await User.findOne({ _id: request.UserId });
        //validation
        if (!password || !confirmPassword || !newPassword) {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: "Password, Confirm Password and New Password is required field",
                }
            });
        }

        //password
        const isMatch = await comparePassword(password, user.password);

        if (!isMatch) {
            return response.status(400).send({
                data: {
                    success: false,
                    msg: 'Password is wrong'
                }
            });
        }
        const hashedPassword = await hashPassword(newPassword);
        const updatePassword = await User.findByIdAndUpdate({ _id: request.UserId },
            { password: hashedPassword },
            { new: true })

        response.status(200).send({
            data: {
                success: true,
                msg: "Password Changed Successfully",
                user: updatePassword

            }
        })

    } catch (error) {
        console.log(error);
        return response.status(500).send({
            success: false,
            message: "Error In  Callcback",
            error,
        });
    }

}

const deleteAccount = async (request, response) => {
    const user = await User.findOne({ _id: request.UserId });
    //validation
    if (!user) {
        return response.status(400).send({
            data: {
                success: false,
                msg: "user not found",
            }
        });
    }
    try {
        await User.findByIdAndDelete({ _id: request.UserId })
        response.status(200).send({
            data: {
                success: true,
                msg: "user deleted successfully",
            }
        });
    } catch (error) {
        console.log(error)
        response.status(500).send({
            data: {
                success: false,
                msg: "Internal Server Error",
            }
        });

    }
}

module.exports = {
    changePassword,
    deleteAccount
}