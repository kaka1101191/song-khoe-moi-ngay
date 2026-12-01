const express = require('express');
const router = express.Router();
const scheduleCtrl = require('../controllers/scheduleController');
const videoCtrl = require('../controllers/videoController');

router.get('/schedules', scheduleCtrl.getSchedules);
router.post('/schedules', scheduleCtrl.createSchedule);
router.patch('/schedules/:id/toggle', scheduleCtrl.toggleSchedule);

router.get('/video', videoCtrl.getVideoDetail);
router.post('/video/:id/like', videoCtrl.likeVideo);
router.post('/comments', videoCtrl.addComment);
router.post('/donate', videoCtrl.donate);

module.exports = router;
