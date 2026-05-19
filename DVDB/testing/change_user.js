import User from '../models/userModel.js';
import bcrypt from 'bcrypt';

(async () => {
  const id = 2
  const name = 'vadya'
  const password = '123'

  const hashedPassword = await bcrypt.hash(password, 10);

  console.log(`hashed: ${hashedPassword}`)

  console.log(await User.update(id, name, hashedPassword));
})();