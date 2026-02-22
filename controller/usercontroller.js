const { get } = require('../routes/userroutes');
const db = require('../utils/db-connection');
const { users, buses } = require('../models/student');

const addentries = async (req, res) => {
	try {
		const { name, email } = req.body;

		const user = await users.create({ name, email });

		res.status(201).json({ message: 'User added', user });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getentries = async (req, res) => {
	try {
		const allUsers = await users.findAll();
		res.status(200).json(allUsers);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const addbusentries = async (req, res) => {
	try {
		const { busnumber, seats } = req.body;

		const bus = await buses.create({ busnumber, seats });

		res.status(201).json({ message: 'Bus added', bus });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getbusentries = async (req, res) => {
	try {
		const allBuses = await buses.findAll();
		res.status(200).json(allBuses);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = {
	addentries,
	getentries,
	addbusentries,
	getbusentries
};