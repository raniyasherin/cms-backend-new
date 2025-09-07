// const pool = require('../db');

// // Add customer
// const addCustomer = async (req, res) => {
//   const { name, email, address, place, dob } = req.body;
//   try {
//     const result = await pool.query(
//       `INSERT INTO customers (name, email, address, place, dob) 
//        VALUES ($1, $2, $3, $4, $5) RETURNING *`,
//       [name, email, address, place, dob]
//     );
//     res.json({ customer: result.rows[0] });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // Get all customers (with optional search)
// const getCustomers = async (req, res) => {
//   const search = req.query.search || '';
//   try {
//     const result = await pool.query(
//       `SELECT * FROM customers 
//        WHERE name ILIKE $1 
//        ORDER BY created_at DESC`,
//       [`%${search}%`]
//     );
//     res.json({ customers: result.rows });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // Update customer
// const updateCustomer = async (req, res) => {
//   const { id } = req.params;
//   const { name, email, address, place, dob } = req.body;
//   try {
//     const result = await pool.query(
//       `UPDATE customers 
//        SET name=$1, email=$2, address=$3, place=$4, dob=$5
//        WHERE id=$7 RETURNING *`,
//       [name, email, address, place, dob, id]
//     );
//     res.json({ customer: result.rows[0] });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// // Delete customer
// const deleteCustomer = async (req, res) => {
//   const { id } = req.params;
//   try {
//     await pool.query(`DELETE FROM customers WHERE id=$1`, [id]);
//     res.json({ message: 'Customer deleted' });
//   } catch (err) {
//     console.error(err.message);
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// module.exports = {
//   addCustomer,
//   getCustomers,
//   updateCustomer,
//   deleteCustomer
// };



const pool = require('../db');

// Add a new customer
const addCustomer = async (req, res) => {
  try {
    const { name, email, address, place, dob } = req.body;
    const result = await pool.query(
      `INSERT INTO customers (name, email, address, place, dob)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, address, place, dob`,
      [name, email, address, place, dob]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all customers (with optional search)
const getCustomers = async (req, res) => {
  try {
    const { search } = req.query;
    let query = `SELECT id, name, email, address, place, dob FROM customers`;
    let params = [];

    if (search) {
      query += ` WHERE name ILIKE $1 OR email ILIKE $1`;
      params.push(`%${search}%`);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Update customer
const updateCustomer = async (req, res) => {
  try {
    const { name, email, address, place, dob } = req.body;
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE customers
       SET name=$1, email=$2, address=$3, place=$4, dob=$5
       WHERE id=$6
       RETURNING id, name, email, address, place, dob`,
      [name, email, address, place, dob, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete customer
const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM customers WHERE id=$1 RETURNING id`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.json({ message: "Customer deleted" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  addCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
};
