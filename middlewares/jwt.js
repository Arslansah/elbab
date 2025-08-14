const jwt = require("jsonwebtoken");

const jwtGenerate = async function(value = {}){
    return await jwt.sign({
        Data: value,
        time: Date(),
        expiresIn: "24h"
    }, process.env.JWT_GENERATE_KEY);
};
exports.jwtGenerate = jwtGenerate;

const jwtDecode = async function(value){
    return await jwt.verify(value, process.env.JWT_GENERATE_KEY);
};
exports.jwtDecode = jwtDecode;