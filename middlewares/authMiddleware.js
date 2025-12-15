const { verifyToken } = require("../services/jwtService");

module.exports = (req,res,next) => {
    // step 1: get authorization header
    const authHeader = req.headers["authorization"];
    
    if(!authHeader){ return res.status(401).json({ message: "No token Provided" })};

    // step 2: extract token from format 'Bearer <token>'
    const token = authHeader.split(" ")[1];

    if(!token) return res.status(401).json({ message: "malformed token" });

    try {
        // step 3 :verify token using jwt
        const decoded = verifyToken(token);

        // step 4 : attached decode user info to req object
        req.user = decoded;

        //procesed to next middleware
        next();

    } catch (error) {
        //if token is invalid or expired
        res.status(500).json({ message: 'invalid or expired token. '})
    }
}

