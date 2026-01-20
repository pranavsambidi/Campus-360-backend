const app = require('./app');

app.listen(5001, () => {
  console.log('Server is running on port 5001');
});

module.exports = (req, res) => {
  app(req, res);
};
