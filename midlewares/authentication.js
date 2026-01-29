const jwt = require('jsonwebtoken');

async function authenticateToken(request, response, next) {
    let token;
    if (
        request.headers.authorization &&
        request.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = request.headers.authorization.split(" ")[1];

            //decodes token id
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            request.UserId = decoded.id;
            next();
        } catch (error) {
            response.status(401).send({
                data: {
                    success: false,
                    mag: "Not authorized, token failed"
                }
            });
        }
    }

    if (!token) {
        response.status(401).send({
            data: {
                success: false,
                mag: "Not authorized, no token"
            }
        })
    }
}

module.exports = {
    authenticateToken
}