const { Schema, model } = require('mongoose');
const { createHmac, randomBytes } = require('node:crypto');
const { createToken } = require('../service/auth');

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  salt: {
    type: String, // Do NOT add required: true here
  },
  password: {
    type: String,
    required: true,
  },
  profileImageURL: {
    type: String,
    default: "/public/images.jpg",
  },
  role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER",
  }
}, { timestamps: true });

// NOTICE: No 'next' parameter in the function ()
userSchema.pre("save", function () {
  const user = this;

  // If password isn't modified, just return. 
  // Mongoose will automatically move to the next step.
  if (!user.isModified("password")) return;

  const salt = randomBytes(16).toString();
  const hashPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashPassword;
  
  // No need to call next() or return next(). 
  // The function finishes, and Mongoose saves the data.
});

userSchema.static("matchPassword",async function(email,password){
  const user = await this.findOne({email});
  if(!user) throw new Error("User not found");
   console.log(user);

  const salt = user.salt;
  const hashedPass = user.password;
  const userProvidePass = createHmac("sha256", salt)
    .update(password)
    .digest("hex");
    if(hashedPass !== userProvidePass) throw new Error("Password incorrect");
    const token = createToken(user);
    return token;
})

const User = model('user', userSchema);
module.exports = User;