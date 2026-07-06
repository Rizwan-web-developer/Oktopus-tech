import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  countryName: { type: String },
  countryCode: { type: String },
  mainService: { type: String, required: true },
  subService: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Agar model pehle se bana hua hai to wo use karega, nahi to naya banaye ga
export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);