const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Increase limit because uploaded images (base64) can be large
app.use(express.json({ limit: '10mb' }));

// Serve static frontend files (index.html, style.css, script.js) from /public
app.use(express.static(path.join(__dirname, 'public')));

// POST route: receives form data (name, bio, image as base64), processes it, sends back formatted profile
app.post('/api/profile', (req, res) => {
  console.log('\n---------------------------------------------');
  console.log('[POST] /api/profile  <-- request received from browser');

  const { name, bio, imageData } = req.body;

  // Basic backend validation
  if (!name || !bio) {
    console.log('[ERROR] Missing name or bio -> sending 400 response');
    return res.status(400).json({ error: 'Name and Bio are required fields.' });
  }

  // "Processing" the data on the backend before sending it to the frontend
  const formattedProfile = {
    name: name.trim(),
    bio: bio.trim(),
    // if user didn't upload an image, use a default placeholder
    imageData: imageData && imageData.trim() !== ''
      ? imageData
      : 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name.trim()) + '&size=150',
    createdAt: new Date().toLocaleString()
  };

  console.log('[OK] Profile processed for:', formattedProfile.name);
  console.log('[RESPONSE] Sending formatted profile back to browser -->');
  console.log('---------------------------------------------\n');

  res.status(200).json(formattedProfile);
});

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Friendly error message if the port is already taken (instead of a scary crash log)
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('\n============================================');
    console.log(`PORT ${PORT} IS ALREADY IN USE.`);
    console.log('This means another server is already running.');
    console.log('Fix: close the other terminal running "node server.js"');
    console.log('OR run these commands in a new terminal:');
    console.log(`   netstat -ano | findstr :${PORT}`);
    console.log('   taskkill /PID <the number you see> /F');
    console.log('============================================\n');
    process.exit(1);
  } else {
    throw err;
  }
});
