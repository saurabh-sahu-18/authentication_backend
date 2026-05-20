const jwt = require('jsonwebtoken');

const auth = async(req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if(!token) {
        return res.status(401).json({message: 'No Token'})
    } 

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); //id
        req.user = decoded;

        next();

    }catch(e) {
        console.error(e);
        return res.status(401).json({message: 'No Token'})
    }
}

module.exports = auth;