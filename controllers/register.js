const { text, username, email } = require("./all");

const register = function(...values){
    return (
        text(values[0], 5, 60) && // name
        username(values[1], 5, 60) && // username
        email(values[2]) && // email
        text(values[3], 5, 255) // password
    );
};
exports.register = register;