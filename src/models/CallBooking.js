import mongoose from "mongoose";

const CallBookingSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  countryName: { type: String },
  countryCode: { type: String },
  meetingDate: { type: String, required: true }, // Format: YYYY-MM-DD
  meetingTime: { type: String, required: true }, // Format: HH:MM
  reminderSent: { type: Boolean, default: false }, // 🚨 Yeh new field automated reminders track karegi
  createdAt: { type: Date, default: Date.now },
});

// Agar model pehle se bana hua hai to wo use karega, nahi to naya banaye ga
export default mongoose.models.CallBooking || mongoose.model("CallBooking", CallBookingSchema);