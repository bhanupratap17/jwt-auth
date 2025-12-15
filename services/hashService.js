const bcrypt = require('bcryptjs');

exports.hashPassword = async (plainPassword) => {
    //bcrypt.hash method is used to convert pass into hashed pass using salt 
    // salt add complexity to the password
return await bcrypt.hash(plainPassword,10);
};

exports.comparePassword = async (plainPass, hashPass) => {
    //bcrypt.compare checks planpass and compare with hashpass true if match
return await bcrypt.compare(plainPass, hashPass)
}