const jwt = require('jsonwebtoken');

exports.generateToken =   ( payload ) => {
    // json.sign method generate a token by using private key on payload
    // expiresin defined how long token is valid.
 return jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '1h'});
};

exports.verifyToken = ( token ) => {
    // jwt.verify method verify the token with private key also token is not expired
    return jwt.verify(token, process.env.JWT_SECRET);
}