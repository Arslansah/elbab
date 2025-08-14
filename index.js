const dotenv = require("dotenv").config();

const Elbab = {
    login: require("./controllers/login"),
    register: require("./process/register"),
    Receive: {
        all: require("./middlewares/all").decode,
        Crypto: {
            decode: require("./middlewares/crypto").decryptData
        },
        Jwt: {
            generate: require("./middlewares/jwt").jwtGenerate,
            decode: require("./middlewares/jwt").jwtDecode
        }
    }
};
exports.Elbab = Elbab;