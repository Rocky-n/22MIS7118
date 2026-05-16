const Log = require("./logger");

const start = async () => {
  const response = await Log(
    "backend",
    "info",
    "handler",
    "logging middleware initialized successfully"
  );

  console.log(response);
};

start();