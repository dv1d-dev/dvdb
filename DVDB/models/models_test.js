const db = require('../config/db');
const User = require('./userModel');
const Wallet = require('./walletModel');
const test = require("node:test");
const assert = require("node:assert");
// @ts-ignore

test('User model tests', async (t) => {
    let testUser = await User.findById(5);
    console.log(testUser);
})