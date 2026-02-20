const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

let submittedEmails = [];

app.post('/submit-form', (req, res) => {
  const { email, password} = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  if (submittedEmails.includes(email)) {
    return res.status(403).json({ message: 'You have already submitted this form.' });
  }

  submittedEmails.push(email);

  console.log(' this is  submittedEmails',submittedEmails)

  const newSubmission = { email, password };
  console.log('New submission:', newSubmission);

  res.status(200).json({ message: 'Form submitted successfully!' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));