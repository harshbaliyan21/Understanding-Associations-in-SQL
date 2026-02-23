const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const IdentityCard = sequelize.define('IdentityCard', {
	id: {
		type: DataTypes.INTEGER,
		primaryKey: true,
		autoIncrement: true,
		allowNull: false
	},
	cardNumber: {
		type: DataTypes.STRING,
		allowNull: false
	},
	
});

module.exports = IdentityCard;