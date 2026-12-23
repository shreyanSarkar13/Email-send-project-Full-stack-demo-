const pool = require("../config/db")
const bcrypt = require("bcrypt");

const findUser = async (email) => {
    const result = await pool.query(
        `select * from users where email = $1`,
        [email]
    );
    return result.rows[0];
}
const hashPassword = async (password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword;
}
const createUser = async ({ name, email, hashedPassword }) => {
    const result = await pool.query(
        `insert into users (name,email,password)
        values ($1,$2,$3)
        returning id,name,email,created_at`,
        [name, email, hashedPassword]
    );

    return result.rows[0];
}
const findUserById = async (id) => {
    const result = await pool.query(
        "SELECT id, name, email, role FROM users WHERE id = $1",
        [id]
    );
    return result.rows[0];
}

module.exports = { findUser, hashPassword, createUser, findUserById }