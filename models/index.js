const student = require('./student');
const identitycard = require('./identitycard');

// one to one relationship
student.hasOne(identitycard)
identitycard.belongsTo(student)

module.exports = {
	student,
	identitycard
}