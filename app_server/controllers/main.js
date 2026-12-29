/* GET homepage */
const index = (req, res) => {
 res.render('index', { title: 'Hostel Register Management System' });
};
module.exports = {
 index
};