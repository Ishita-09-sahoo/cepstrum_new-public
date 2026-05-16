const Team = require('../models/team');

const createTeam = async (req, res) => {
  try {
    const {
      name,
      year,
      email,
      contact,
      image,
      linkedin,
      instagram
    } = req.body;

    const team = await Team.create({
      name,
      year,
      email,
      contact,
      image,
      linkedin,
      instagram
    });

    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({ message: 'Error creating team member', error: error.message });
  }
};

const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find().sort({ year: 1 });
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team', error: error.message });
  }
};

const getTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.teamId);

    if (!team) return res.status(404).json({ message: 'Team member not found' });

    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team member', error: error.message });
  }
};

const updateTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(
      req.params.teamId,
      req.body,
      { new: true, runValidators: true }
    );

    if (!team) return res.status(404).json({ message: 'Team member not found' });

    res.json(team);
  } catch (error) {
    res.status(500).json({ message: 'Error updating team member', error: error.message });
  }
};

const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.teamId);

    if (!team) return res.status(404).json({ message: 'Team member not found' });

    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting team member', error: error.message });
  }
};

module.exports={
    createTeam,
    getAllTeams,
    getTeam,
    updateTeam,
    deleteTeam
}
