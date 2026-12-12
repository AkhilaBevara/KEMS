const express = require('express');
const { body } = require('express-validator');
const {
  getPrograms,
  createProgram,
  deleteProgram,
  getFaculty,
  createFaculty,
  deleteFaculty,
  getNotices,
  createNotice,
  deleteNotice,
  getEvents,
  createEvent,
  deleteEvent,
  submitAdmission,
  getAdmissions,
  updateAdmissionStatus,
  submitInquiry,
  getInquiries,
  resolveInquiry,
} = require('../controllers/schoolController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/programs', getPrograms);
router.get('/faculty', getFaculty);
router.get('/notices', getNotices);
router.get('/events', getEvents);

router.post(
  '/admissions',
  [
    body('studentName').notEmpty().withMessage('Student name is required'),
    body('parentName').notEmpty().withMessage('Parent name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone is required'),
    body('dateOfBirth').isISO8601().withMessage('Valid date of birth is required'),
    body('gradeApplying').notEmpty().withMessage('Grade is required'),
    body('address').notEmpty().withMessage('Address is required'),
    validateRequest,
  ],
  submitAdmission
);

router.post(
  '/inquiries',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('message').notEmpty().withMessage('Message is required'),
    validateRequest,
  ],
  submitInquiry
);

router.post('/programs', protect, authorize('admin'), createProgram);
router.delete('/programs/:id', protect, authorize('admin'), deleteProgram);

router.post('/faculty', protect, authorize('admin'), createFaculty);
router.delete('/faculty/:id', protect, authorize('admin'), deleteFaculty);

router.post('/notices', protect, authorize('admin', 'teacher'), createNotice);
router.delete('/notices/:id', protect, authorize('admin'), deleteNotice);

router.post('/events', protect, authorize('admin', 'teacher'), createEvent);
router.delete('/events/:id', protect, authorize('admin'), deleteEvent);

router.get('/admissions', protect, authorize('admin'), getAdmissions);
router.patch('/admissions/:id', protect, authorize('admin'), updateAdmissionStatus);

router.get('/inquiries', protect, authorize('admin'), getInquiries);
router.patch('/inquiries/:id/resolve', protect, authorize('admin'), resolveInquiry);

module.exports = router;

