const jwt = require("jsonwebtoken");
const { JWTSECRET } = require("../config");

function userauth(req, res, next) {
    try {
        const token = req.headers.authorization.split(" ")[1];

        if(!token) {
            return res.status(401).send("token missing")
        }
        
        const decoded = jwt.verify(token, JWTSECRET);

        if(decoded) {
            req.userId = decoded.Id;
            next();
        }
        else {
            return res.status(401).send("invalid token");
        }
    } catch(error) {
        return res.status(401).send("unauthorized");
    }
}

module.exports = userauth;