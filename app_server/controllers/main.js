const index=(req, res, next) => {
  res.render('index', { title: 'WPM LAB',
    tagline: 'welcome to wpm lab',
    name: 'M.Vaishnavi',
    rollno:'23eg107f16'
   });
}
module.exports = {
  index};