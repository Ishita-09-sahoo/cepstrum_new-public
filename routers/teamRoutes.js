const express = require('express');
const router = express.Router();

const {
  createTeam,
  getAllTeams,
  getTeam,
  updateTeam,
  deleteTeam,
  addMemberToTeam,
  removeMemberFromTeam
} = require('../controllers/teamController');

const { auth } = require('../middlewares/authMiddleware');
const { checkRole } = require('../middlewares/roleMiddleware');

router.post('/', auth, checkRole('admin'), createTeam);

router.get('/', getAllTeams);

router.get('/:teamId', getTeam);

router.put('/:teamId', auth, checkRole('admin'), updateTeam);

router.delete('/:teamId', auth, checkRole('admin'), deleteTeam);

router.post('/:teamId/members', auth, checkRole('admin'), addMemberToTeam);

router.delete('/:teamId/members/:userId', auth, checkRole('admin'), removeMemberFromTeam);

module.exports = router;
