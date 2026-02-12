const adminAuth = (req, res, next) => {
  const adminKey = req.headers['x-admin-key']

  if (!adminKey) {
    return res.status(401).json({ message: 'Admin key missing' })
  }

  if (adminKey !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ message: 'Unauthorized admin access' })
  }

  next()
}

module.exports = adminAuth
