// Generate poster from Zaznamy video
// Run this after uploading videos to videos.simonmeszaros.sk

const { exec } = require('child_process');

exec('ffmpeg -i https://videos.simonmeszaros.sk/zaznamy-1.mp4 -ss 00:00:01 -vframes 1 -vf scale=1280:720 public/images/projects/zaznamy-poster.webp', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`);
  }
  console.log('Poster generated successfully!');
});
