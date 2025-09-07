// const pool = require('../db');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const register = async (req, res) => {
//     const { name, email, password } = req.body;

//     try {
//         // check if user exists
//         const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
//         if(userExists.rows.length > 0) {
//             return res.status(400).json({ message: 'User already exists' });
//         }

//         // hash password
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(password, salt);

//         // insert into database
//         await pool.query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', 
//                          [name, email, hashedPassword]);

//         res.status(201).json({ message: 'User registered successfully' });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// const login = async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
//         if(user.rows.length === 0) {
//             return res.status(400).json({ message: 'Invalid credentials' });
//         }

//         const validPassword = await bcrypt.compare(password, user.rows[0].password);
//         if(!validPassword) {
//             return res.status(400).json({ message: 'Invalid credentials' });
//         }

//         // create JWT token
//         const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '1h' });

//         res.json({ token, user: { id: user.rows[0].id, name: user.rows[0].name, email: user.rows[0].email } });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };


// // DELETE USER
// const deleteUser = async (req, res) => {
//     try {
//         const token = req.headers['authorization']?.split(' ')[1]; // Bearer token
//         if (!token) return res.status(401).json({ message: "No token provided" });

//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         const userId = decoded.id;

//         const user = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
//         if (user.rows.length === 0) {
//             return res.status(404).json({ message: "User info missing" });
//         }

//         await pool.query('DELETE FROM users WHERE id = $1', [userId]);
//         res.json({ message: "User deleted successfully" });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).json({ message: "Server error" });
//     }
// };


// module.exports = { register, login, deleteUser };






const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await pool.query('INSERT INTO users (name, email, password) VALUES ($1, $2, $3)', 
                     [name, email, hashedPassword]);

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// LOGIN
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, user: { id: user.rows[0].id, name: user.rows[0].name, email: user.rows[0].email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Token expired, please log in again" });
      }
      return res.status(401).json({ message: "Invalid token" });
    }

    const userId = decoded.id;
    const user = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);

    if (user.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    await pool.query('DELETE FROM users WHERE id = $1', [userId]);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


module.exports = { register, login, deleteUser };
