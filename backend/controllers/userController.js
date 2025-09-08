import User from "../models/User.js";
import fs from 'fs';
import path from 'path';


const getFullAvatarUrl = (req, avatarPath) => {
  if (!avatarPath) return null;
  if (avatarPath.startsWith('http')) return avatarPath; 
  
  const protocol = req.protocol;
  const host = req.get('host');
  return `${protocol}://${host}${avatarPath}`;
};

const transformUserWithFullAvatar = (req, user) => {
  const userObj = user.toObject();
  return userObj;
};

export const getUserProfile = async (req, res) => {
  try {
    console.log("User profile endpoint");
    console.log("User:", req.user);
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const userId=req.user.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    
    // Transform user object with full avatar URL
    const userWithFullAvatar = transformUserWithFullAvatar(req, user);
    res.json({ success: true, message: "User retrieved successfully", user: userWithFullAvatar });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    console.log("Update profile request body:", req.body);
    const reqData = req.body;
    console.log("req user",req.user);
    const userId = req.user.id;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (reqData.name !== undefined && reqData.name.trim() !== '') {
      user.name = reqData.name.trim();
    }
    if (reqData.email !== undefined && reqData.email.trim() !== '') {
      user.email = reqData.email.trim();
    }
    if (reqData.phone !== undefined) {
      user.phone = reqData.phone;
    }
    if (reqData.address !== undefined) {
      user.address = reqData.address;
    }
    if (reqData.dateOfBirth !== undefined) {
      user.dateOfBirth = reqData.dateOfBirth;
    }
    if (reqData.avatar !== undefined) {
      user.avatar = reqData.avatar;
    }

    await user.save();
    console.log("User updated successfully:", user);
    
    // Transform user object with full avatar URL
    const userWithFullAvatar = transformUserWithFullAvatar(req, user);
    res.json({ success: true, message: "User profile updated", user: userWithFullAvatar });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const userId = req.user.id;
    const user = await User.findById(userId);
    
    if (!user) {
      
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (user.avatar && !user.avatar.includes('randomuser.me') && !user.avatar.startsWith('http')) {
      const uploadPath = process.env.UPLOAD_PATH || 'uploads/profiles';
      const oldImagePath = path.join(uploadPath, path.basename(user.avatar));
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    const uploadPath = process.env.UPLOAD_PATH || 'uploads/profiles';
    const relativePath = `/${uploadPath}/${req.file.filename}`;
    const fullAvatarUrl = getFullAvatarUrl(req, relativePath);
    user.avatar = fullAvatarUrl;
    await user.save();
    const userWithFullAvatar = transformUserWithFullAvatar(req, user);
    res.json({ 
      success: true, 
      message: "Profile picture uploaded successfully", 
      avatar: fullAvatarUrl,
      user: userWithFullAvatar
    });
  } catch (err) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    console.error("Upload profile picture error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
