const crypto = require('crypto')

exports.hashBuffer = (buf) => crypto.createHash('sha256').update(buf).digest('hex')
