import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    course: { type: String, required: true },
    message: { type: String, default: "" },
  },
  { timestamps: true }
);

// model check syntax (ESM safe)
const StudentModel =
  mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);

export default StudentModel;
