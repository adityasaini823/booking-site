import User from "../models/User.js";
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
    res.json({ success: true, message: "User retrieved successfully", user });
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

    // Only update fields that are provided and not empty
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
    res.json({ success: true, message: "User profile updated", user });
  } catch (err) {
    console.error("Update profile error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
