 import User from "../models/user.model.js"
 import { v2 as cloudinary } from "cloudinary"
 
 export async function me(req, res) {
    try {
        const user = await User.findById(req.userId).select("-passwordHash");
        res.json({ user })
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
 }

 export async function updateProfile(req, res) {
    try {
        const user = await User.findById(req.userId);

        if( !user ) return res.status(404).json({ message: "User not found" });

        //Allow Fields 
        const payload = req.body;
        const allowed = ["profile", "feedbacks", "earnings", "stats"];

        // Update normal fields
        for (const k of allowed) {
            if (payload[k] !== undefined ) user[k] = payload[k];
        }

        // Check if file uploaded
        if( req.file ) {
            const uploadResults = await cloudinary.uploader.upload_stream(
                { folde: "profile_pics" },
                ( error, result ) => {
                    if (error) throw error;
                    user.profile.avatar = result.secure_url;
                     user.save()
                }
            );

            // pipe multer buffer
            uploadResults.end(req.file.buffer);
        } else {
            await user.save();
        }
            res.json({ user });

    } catch (error) {
        console.log("Error in update Profile ", error.message);
        res.status(500).json({ message: err.message });

    }
 }

 