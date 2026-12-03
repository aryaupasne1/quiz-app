const JWT_SECRET = process.env.JWT_SECRET;
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
    try {
        const { token } = req.headers;
        console.log("token",token);
        const decoded = jwt.verify(token, JWT_SECRET);
        console.log("token", decoded.userId);
        req.userId = decoded.userId;
        req.role = decoded.role;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: "invalid token" });
    }
}

const requireAdmin = (req, res, next) => {
    try {
        const { token } = req.headers;
        console.log("token",token);
        const decoded = jwt.verify(token, JWT_SECRET);
        console.log("token", decoded);
        if(!decoded.role.includes("admin")){
            res.status(403).json({success:false,error:"Not Allowed"});
        }
        req.userId = decoded.userId;
        req.role = decoded.role;
        next();
    } catch (error) {
        res.status(401).json({ success: false, error: "invalid token" });
    }
}

module.exports = {
    requireAuth,
    requireAdmin
}