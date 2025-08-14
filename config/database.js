const mysql = require("mysql2");

module.exports = async function(){
    const connection = mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME
    });

    connection.connect((err) => {
        if (err) {
            console.error('Bağlantı hatası:', err);
            return;
        }
        console.log('Veritabanına bağlandı');
    });
    
    return connection;
};