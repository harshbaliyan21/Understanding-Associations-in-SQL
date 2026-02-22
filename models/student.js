const Sequelize = require('sequelize');
const sequelize = require('../utils/db-connection');

const users = sequelize.define('users', {
	id: {
		type: Sequelize.INTEGER,
		autoIncrement: true,
		primaryKey: true
	},
	name: {
		type: Sequelize.STRING,
		allowNull: false
	},
	email: {
		type: Sequelize.STRING,
		allowNull: false,
		unique: true
	}
});

const buses = sequelize.define('buses', {
	id: {
		type: Sequelize.INTEGER,
		autoIncrement: true,
		primaryKey: true
	},
	busnumber: {
		type: Sequelize.STRING,
		allowNull: false
	},
	seats: {
		type: Sequelize.INTEGER,
		allowNull: false
	}
});

const bookings = sequelize.define('bookings', {
	id: {
		type: Sequelize.INTEGER,
		autoIncrement: true,
		primaryKey: true
	},
	userId: {
		type: Sequelize.INTEGER,
		allowNull: false,
		references: {
			model: 'users',
			key: 'id'
		}
	},
	busId: {
		type: Sequelize.INTEGER,
		allowNull: false,
		references: {
			model: 'buses',
			key: 'id'
		}
	}
});

const payment = sequelize.define('payment', {
	id: {
		type: Sequelize.INTEGER,
		autoIncrement: true,
		primaryKey: true
	},
	bookingId: {
		type: Sequelize.INTEGER,
		allowNull: false,
		references: {
			model: 'bookings',
			key: 'id'
		}
	},
	amount: {
		type: Sequelize.FLOAT,
		allowNull: false
	}
});

module.exports = {
	users,
	buses,
	bookings,
	payment
};