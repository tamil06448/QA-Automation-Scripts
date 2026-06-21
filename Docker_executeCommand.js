const Docker = require('dockerode');

// Create a Docker instance
const docker = new Docker();

// Define the container name or ID
const containerNameOrId = 'your_container_name_or_id';

// Define the command to execute
const command = ['ls', '-l']; // Replace with your desired command and arguments

// Execute the command inside the container using Docker CLI
const execOptions = {
  AttachStdout: true,
  AttachStderr: true,
  Cmd: ['docker', 'exec', containerNameOrId, ...command],
};

docker.run('ubuntu', [], process.stdout, execOptions, (err, data, container) => {
  if (err) {
    console.error('Error executing command:', err);
  } else {
    console.log('Command executed successfully');
  }
  // Remove the container
    container.remove(() => {});
});
