module.exports = async (req, res) => {
  const ms = Math.min(9500, parseInt((req.query && req.query.ms) || '3000', 10) || 3000);
  await new Promise(r => setTimeout(r, ms));
  res.setHeader('content-type', 'image/gif');
  res.end(Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64'));
};
