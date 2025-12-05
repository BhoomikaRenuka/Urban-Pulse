const express = require('express');
const {
  getIssues,
  getIssue,
  createIssue,
  updateIssue,
  deleteIssue,
  addStatusUpdate,
  takeUpIssue
} = require('../controllers/issueController');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router
  .route('/')
  .get(protect, getIssues)
  .post(protect, upload.single('photo'), createIssue);

router
  .route('/:id')
  .get(protect, getIssue)
  .put(protect, updateIssue)
  .delete(protect, deleteIssue);

router.route('/:id/status')
  .post(protect, addStatusUpdate)
  .put(protect, addStatusUpdate);

router.route('/:id/take-up')
  .post(protect, authorize('volunteer'), takeUpIssue);

module.exports = router;
