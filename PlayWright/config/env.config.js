const config = {
    baseUrl: process.env.BASE_URL || 'https://bugbash.syook.com/',
    timeout: parseInt(process.env.TIMEOUT) || 30000,
    retries: parseInt(process.env.RETRIES) || 1,
    workers: parseInt(process.env.WORKERS) || 3,
    headless: process.env.HEADLESS !== 'false',
};

module.exports = config;
