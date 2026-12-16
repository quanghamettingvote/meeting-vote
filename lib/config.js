const fs = require('fs');
const path = require('path');

const DEFAULT_ADMIN_PASSWORD = '';
const DEFAULT_VOTERS = [];

function getAdminPassword(env = process.env) {
  return env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
}

function loadVoters(votersFilePath = null) {
  const resolvedPath = votersFilePath || path.join(__dirname, '..', 'config', 'voters.json');
  const normalizedPath = path.resolve(resolvedPath);

  if (fs.existsSync(normalizedPath)) {
    try {
      const content = fs.readFileSync(normalizedPath, 'utf-8');
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (error) {
      console.warn(`[CONFIG] Không đọc được ${normalizedPath}:`, error.message);
    }
  }

  try {
    fs.mkdirSync(path.dirname(normalizedPath), { recursive: true });
    fs.writeFileSync(normalizedPath, JSON.stringify(DEFAULT_VOTERS, null, 2) + '\n', 'utf-8');
  } catch (error) {
    console.warn(`[CONFIG] Không thể ghi ${normalizedPath}:`, error.message);
  }

  return DEFAULT_VOTERS;
}

module.exports = {
  DEFAULT_ADMIN_PASSWORD,
  DEFAULT_VOTERS,
  getAdminPassword,
  loadVoters
};
