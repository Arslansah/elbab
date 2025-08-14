const { encryptData } = require("./crypto");
const { jwtDecode } = require("./jwt");

const decode = async (cryptionData, keysData) => {
    const dataJWT = await jwtDecode(cryptionData);
    console.log(dataJWT);
    const dataEncryption = await encryptData(keysData[0], keysData[1], dataJWT.Data);
    return dataEncryption;
};
exports.decode = decode;