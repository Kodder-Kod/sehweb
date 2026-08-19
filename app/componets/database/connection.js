import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: 'localhost',
  user: 'root', // or your XAMPP MySQL username
  password: '', // default is empty in XAMPP
  database: 'sabatia_eye_hospital',
});

export default db ;
