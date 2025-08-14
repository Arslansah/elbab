const validator = require("validator");

const email = function(value){
    // Veritabanı doğrulaması yapılacak.
    return validator.isEmail(value);
};
exports.email = email;

const username = function(value){
    // Veritabanı doğrulaması yapılacak.
    return text(value, 3, 60);
};
exports.username = username;

const text = function(value, min, max){
    // String uzunulğu doğrulama
    return validator.isLength(value, { min: min, max: max });
};
exports.text = text;