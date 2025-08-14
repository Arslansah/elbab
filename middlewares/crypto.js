crypto = require("crypto");

const cryptoGenerate = function(generate_key = process.env.CRYPTO_GENERATE_KEY, encription_key = process.env.CRYPTO_ENCRIPTION_KEY){
    const key = crypto
        .createHash('sha512')
        .update(generate_key)
        .digest("hex")
        .substring(0, 32);
    
    const encryptionIV = crypto
        .createHash('sha512')
        .update(encription_key)
        .digest('hex')
        .substring(0, 16);
    
    return {key, encryptionIV};
};
exports.cryptoGenerate = cryptoGenerate;

const encryptData = async function(key = null, encriptionIV = null, data){
    if(key === null && encriptionIV === null){
        const generate = cryptoGenerate();
        key = generate.key;
        encriptionIV = generate.encryptionIV;
    };

    const cipher = crypto.createCipheriv("aes-256-cbc", key, encriptionIV);
    return {
        Keys: [key, encriptionIV],
        Token: Buffer.from(
            cipher.update(JSON.stringify(data), 'utf8', 'hex') + cipher.final('hex')
        ).toString('base64')
    };
};
exports.encryptData = encryptData;

const decryptData = function(key = null, encryptionIV = null, data){
    if(key === null && encryptionIV === null){
        const generate = cryptoGenerate();
        key = generate.key;
        encryptionIV = generate.encryptionIV;
    };
    console.log(20, key, encryptionIV);
    const buff = Buffer.from(data, 'base64').toString('utf-8');
    const decipher = crypto.createDecipheriv("aes-256-cbc", key, encryptionIV);
    return (
        decipher.update(buff.toString('utf8'), 'hex', 'utf8') +
        decipher.final('utf8')
    );
};
exports.decryptData = decryptData;