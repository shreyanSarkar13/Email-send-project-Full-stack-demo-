const bcrypt = require("bcrypt");
async function test() {
    const og_password = "L0rdsh1va#";
    const test_password = "hello12345";
    const hashed_password1 = await bcrypt.hash(og_password, 10);
    const hashed_password2 = await bcrypt.hash(test_password, 10);
    const compare = await bcrypt.compare(og_password, hashed_password2);
    console.log(hashed_password1);
    console.log(compare);
}

test();