const getPlatform = () => {
  return process.platform;
}

const createHash = (event, input) => {
  const hashInstance = crypto.createHash('sha256');
  const hash = hashInstance.update(input).digest('hex');

  return hash;
}

module.exports = { getPlatform, createHash };
