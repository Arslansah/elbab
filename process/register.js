const database = require("../config/database");
const bcrypt = require("bcrypt");
const { register } = require("../controllers/register");
const { jwtGenerate } = require("../middlewares/jwt");
const { encryptData, cryptoGenerate } = require("../middlewares/crypto");
const returndata = require("../middlewares/returndata");

module.exports = async function(name, username, email, password){
    const bcryptPassword = await bcrypt.hash(password, 12);
    
    const db = await database();
    const check = await register(name, username, email, password);
    if(check){
        const result = new Promise((resolve, reject) => {
            try {
                const crypto = cryptoGenerate();
                const query = `INSERT INTO logins (name, username, email, password, \`key\`, \`encryptionIV\`, createdAt, updatedAt) VALUES ('${name}', '${username}', '${email}', '${bcryptPassword}', '${crypto.key}', '${crypto.encryptionIV}', NOW(), NOW())`;
                db.query(query, async (err, res) => {
                    if(res){
                        const data = {
                            id: res.insertId,
                            name, username, email
                        };

                        const cryptoData = await encryptData(crypto.key, crypto.encryptionIV, data);
                        const jwtData = await jwtGenerate(cryptoData.Token);

                        return resolve(
                            returndata(200, {
                                Keys: cryptoData.Keys,
                                Token: jwtData
                            }, true)
                        );
                    }else{
                        console.error(err);
                        return resolve(
                            returndata(200, null, false)
                        );
                    };
                });
            } catch (error) {
                console.error(error);
                return resolve(returndata(404, null, false));            
            };
        });
        return result;
    }else{
        return returndata(404, null, false);
    };
};