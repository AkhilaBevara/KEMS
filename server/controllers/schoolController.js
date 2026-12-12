const Program = require('../models/Program');
const Faculty = require('../models/Faculty');
const Notice = require('../models/Notice');
const SchoolEvent = require('../models/SchoolEvent');
const Admission = require('../models/Admission');
const Inquiry = require('../models/Inquiry');
const { ApiError, asyncHandler } = require('../middleware/error');
const { sendEmail } = require('../utils/mailer');

exports.getPrograms = asyncHandler(async (req, res) => {
  const programs = await Program.find().sort({ createdAt: 1 });
  res.json({ success: true, data: programs });
});

exports.createProgram = asyncHandler(async (req, res) => {
  const program = await Program.create(req.body);
  res.status(201).json({ success: true, data: program });
});

exports.deleteProgram = asyncHandler(async (req, res) => {
  const item = await Program.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Program not found');
  res.json({ success: true, message: 'Program deleted' });
});

exports.getFaculty = asyncHandler(async (req, res) => {
  const { department } = req.query;
  const filter = department && department !== 'All' ? { department } : {};
  const faculty = await Faculty.find(filter).sort({ name: 1 });
  res.json({ success: true, data: faculty });
});

exports.createFaculty = asyncHandler(async (req, res) => {
  const member = await Faculty.create(req.body);
  res.status(201).json({ success: true, data: member });
});

exports.deleteFaculty = asyncHandler(async (req, res) => {
  const item = await Faculty.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Faculty member not found');
  res.json({ success: true, message: 'Faculty member deleted' });
});

exports.getNotices = asyncHandler(async (req, res) => {
  const notices = await Notice.find().sort({ isPinned: -1, createdAt: -1 });
  res.json({ success: true, data: notices });
});

exports.createNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.create({ ...req.body, publishedBy: req.user._id });
  res.status(201).json({ success: true, data: notice });
});

exports.deleteNotice = asyncHandler(async (req, res) => {
  const item = await Notice.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Notice not found');
  res.json({ success: true, message: 'Notice deleted' });
});

exports.getEvents = asyncHandler(async (req, res) => {
  const events = await SchoolEvent.find().sort({ date: 1 });
  res.json({ success: true, data: events });
});

exports.createEvent = asyncHandler(async (req, res) => {
  const event = await SchoolEvent.create(req.body);
  res.status(201).json({ success: true, data: event });
});

exports.deleteEvent = asyncHandler(async (req, res) => {
  const item = await SchoolEvent.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Event not found');
  res.json({ success: true, message: 'Event deleted' });
});

exports.submitAdmission = asyncHandler(async (req, res) => {
  const admission = await Admission.create(req.body);
  await sendEmail({
    to: admission.email,
    subject: 'Admission Application Received - KERALA E.M SCHOOL',
    html: `<p>Dear ${admission.parentName},</p>
           <p>We have received the admission application for <strong>${admission.studentName}</strong> (${admission.gradeApplying}).</p>
           <p>Our admissions office will review it shortly.</p>`,
  });
  res.status(201).json({ success: true, data: admission });
});

exports.getAdmissions = asyncHandler(async (req, res) => {
  const admissions = await Admission.find().sort({ createdAt: -1 });
  res.json({ success: true, data: admissions });
});

exports.updateAdmissionStatus = asyncHandler(async (req, res) => {
  const { status, remarks } = req.body;
  if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
    throw new ApiError(400, 'Invalid status');
  }
  const admission = await Admission.findByIdAndUpdate(
    req.params.id,
    { status, remarks: remarks || '' },
    { new: true }
  );
  if (!admission) throw new ApiError(404, 'Application not found');

  await sendEmail({
    to: admission.email,
    subject: `Admission Application ${status} - KERALA E.M SCHOOL`,
    html: `<p>Dear ${admission.parentName},</p>
           <p>The admission application for <strong>${admission.studentName}</strong> has been <strong>${status}</strong>.</p>
           ${remarks ? `<p>Remarks: ${remarks}</p>` : ''}`,
  });

  res.json({ success: true, data: admission });
});

exports.submitInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  res.status(201).json({ success: true, data: inquiry });
});

exports.getInquiries = asyncHandler(async (req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  res.json({ success: true, data: inquiries });
});

exports.resolveInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status: 'Resolved' },
    { new: true }
  );
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  res.json({ success: true, data: inquiry });
});

