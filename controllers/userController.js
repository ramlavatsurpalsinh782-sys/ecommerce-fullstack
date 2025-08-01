const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

// SIGNUP
const createUser = async (req, res, next) => {
  try {
    const { name, password, email, phone } = req.body;

    const data = await userModel.create({ name, password, email, phone });

    // Store name in cookie (for getUser)
    res.cookie('data', data.name);

    // Optionally store JWT token
    const payload = {
      name: data.name,
      id: data._id,
    };
    const token = jwt.sign(payload, 'private-key');
    res.cookie('token', token);

    res.send(data);
  } catch (err) {
    next(err);
  }
};

//  GET USER (From Cookie)
const getUser = (req, res) => {
  const userName = req.cookies.data;
  if (userName) {
    res.json({ userName });
  } else {
    res.json({ error: 'User not found in cookies' });
  }
};

// LOGIN
const Login = async (req, res, next) => {
  try {
    const { name, password } = req.body;
    const data = await userModel.findOne({ name });

    if (!data) {
      return res.send('Name not found');
    }

    if (data.password !== password) {
      return res.send('Password does not match');
    }

    // Store JWT and username in cookie
    let payload = {
      name: data.name,
      password: data.password,
      id: data.id
    };
    const token = jwt.sign(payload, 'private-key');

    return res
      .cookie('token', token)
      .cookie('data', data.name)
      .send('logged in');
  } catch (err) {
    next(err);
  }
};

//  VERIFY TOKEN
const verifyToken = (req, res) => {
  try {
    let token = req.headers.authorization.split(' ')[1];
    let decoded = jwt.verify(token, 'private-key');
    return res.send(decoded);
  } catch (err) {
    return res.status(401).send("Invalid Token");
  }
};

module.exports = {
  createUser,
  getUser,
  Login,
  verifyToken
};
