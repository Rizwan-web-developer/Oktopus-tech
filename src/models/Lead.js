import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  service: { type: String, required: true },
  timeline: { type: String, required: true },
  budget: { type: String, required: true },
  details: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);