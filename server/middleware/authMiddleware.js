const JWT_SECRET = process.env.JWT_SECRET;
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
    try {
        const { token } = req.headers;
        const decoded = jwt.verify(token, JWT_SECRET);
        console.log("token",decoded.userId);
        req.userId = decoded.userId;
        req.role=decoded.role;
        next();
    } catch (error) {
        res.status(400).json({success:false,error:"invalid token"});
    }
}

const requireAdmin=()=>{
    
}

module.exports = {
    requireAuth
}