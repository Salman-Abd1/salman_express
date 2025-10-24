const express = require('express');
const app = express();
const port = 3000

// GET
app.get('/get', (req, res) => {
  res.send('GET berhasil');
});

// POST
app.post('/post', (req, res) => {
  res.send('POST berhasil');
});

// PUT
app.put('/put', (req, res) => {
  res.send('PUT berhasil');
});

// PATCH
app.patch('/patch', (req, res) => {
  res.send('PATCH berhasil');
});

// DELETE
app.delete('/delete', (req, res) => {
  res.send('DELETE berhasil');
});

app.listen(port, () => console.log(`Server jalan di http://localhost:${port}`));
