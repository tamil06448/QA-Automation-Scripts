const Docker = require('dockerode');
const fs = require('fs');

const docker = new Docker();

const containerName = 'webapp-container';
const imageName = 'webapp-image';

// Build the Docker image
docker.buildImage({
  context: __dirname,
  src: ['Dockerfile', 'app.js', 'package.json', 'package-lock.json'],
}, { t: imageName }, (err, stream) => {
  if (err) {
    console.error('Error building image:', err);
    return;
  }

  // Log build output
  docker.modem.followProgress(stream, onFinished, onProgress);
});

function onFinished(err, output) {
  if (err) {
    console.error('Error building image:', err);
    return;
  }

  // Create and start the container
  docker.createContainer({
    Image: imageName,
    name: containerName,
    HostConfig: {
      PortBindings: { '3000/tcp': [{ HostPort: '3000' }] },
    },
  }, (err, container) => {
    if (err) {
      console.error('Error creating container:', err);
      return;
    }

    container.start(() => {
      console.log('Container is running');

      // Cleanup: Remove the container after it stops
      container.wait(() => {
        container.remove(() => {
          console.log('Container removed');
        });
      });
    });
  });
}

function onProgress(event) {
  // Log build progress if needed
}
