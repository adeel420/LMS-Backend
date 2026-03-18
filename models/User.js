const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'learner', 'accessor', 'iqa', 'eqa'], 
    required: true 
  },
  userId: { type: String, unique: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  personalDetails: {
    name: String,
    phone: String,
    dateOfBirth: String,
    registrationDate: { type: String, default: () => new Date().toLocaleDateString() },
    ethnicity: String
  },
  loginAttempts: [{
    timestamp: { type: Date, default: Date.now },
    userAgent: String,
    ip: String,
    success: { type: Boolean, default: true }
  }],
  captchaAttempts: [{
    timestamp: { type: Date, default: Date.now },
    success: { type: Boolean, default: false }
  }]
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  
  if (this.userId) return next();
  
  if (!this.userId) {
    const prefix = this.role.toUpperCase().substring(0, 3);
    
    // Get all existing userIds for this role and find the next number
    const existingUsers = await this.constructor.find({ 
      role: this.role, 
      userId: { $regex: `^${prefix}` } 
    }).select('userId').sort({ userId: 1 });
    
    let nextNumber = 1;
    for (const user of existingUsers) {
      const currentNumber = parseInt(user.userId.substring(3));
      if (currentNumber === nextNumber) {
        nextNumber++;
      } else {
        break;
      }
    }
    
    this.userId = `${prefix}${String(nextNumber).padStart(4, '0')}`;
  }
  
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);