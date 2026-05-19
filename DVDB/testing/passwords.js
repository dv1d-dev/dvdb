const bcrypt = require("bcrypt");

main = async () => {
    const hashedPassword = await bcrypt.hash('123', 10);
    console.log(hashedPassword);
}

main().catch(console.error).finally(() => process.exit(0));