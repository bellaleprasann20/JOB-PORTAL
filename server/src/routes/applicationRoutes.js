import express from 'express';
import {
  applyForJob,
  getMyApplications,
  getApplicationsByJob,
  updateApplicationStatus,
  withdrawApplication,
} from '../controllers/applicationController.js';
import protect from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post(
  '/:jobId',
  protect,
  authorize('jobseeker'),
  upload.single('resume'),
  applyForJob
);

router.get(
  '/my-applications',
  protect,
  authorize('jobseeker'),
  getMyApplications
);

router.get(
  '/job/:jobId',
  protect,
  authorize('employer', 'admin'),
  getApplicationsByJob
);

router.patch(
  '/:id/status',
  protect,
  authorize('employer', 'admin'),
  updateApplicationStatus
);

router.delete(
  '/:id',
  protect,
  authorize('jobseeker'),
  withdrawApplication
);

export default router;