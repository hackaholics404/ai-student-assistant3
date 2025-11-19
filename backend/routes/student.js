```js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const studentController = require('../controllers/studentController');

router.post('/upload', auth, upload.single('file'), studentController.uploadFile);
router.post('/generate-summary', auth, studentController.generateSummary);
router.post('/generate-study-plan', auth, studentController.generateStudyPlan);
router.post('/ask-doubt', auth, studentController.askDoubt);
router.get('/resources', auth, studentController.getResources);

module.exports = router;