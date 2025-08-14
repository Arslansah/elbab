const bcrypt = require("bcrypt");
const database = require("../config/database");
const { jwtGenerate } = require("../middlewares/jwt");
const { encryptData, decryptData } = require("../middlewares/crypto");
const returndata = require("../middlewares/returndata");

module.exports = async function(email, password, table_name = "logins"){
    const query = `SELECT id, name, username, email, password FROM ${table_name} WHERE email='${email}' LIMIT 1`;

    const db = await database();
    
    const result = new Promise((resolve, reject) => {
        try {
            db.query(query, async (err, res) => {
                if(res.length > 0){
                    const value = res[0];
                    if(await bcrypt.compare(password, value.password)){
                        delete value.password;
                        const cryptoData = await encryptData(null, null, value);
                        const jwtData = await jwtGenerate(cryptoData.Token);
                        return resolve(returndata(200, {
                            Token: jwtData
                        }, true));
                    }else{
                        return resolve(returndata(200, null, false));
                    };
                }else{
                    return resolve(returndata(200, null, false));
                };
            });
        } catch (error) {
            console.error(error);
            return resolve(returndata(200, null, false));
        };
    });        
    return result;
};