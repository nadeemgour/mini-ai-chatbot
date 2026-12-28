
const jwt = require('jsonwebtoken');

const { User } = require('../database/models');

const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authentication token is required.'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET, {
                algorithms: ['HS256']
            }
        );

        if (!decoded.userId || !Number.isInteger(decoded.userId)) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token.'
            });
        }
        

        const user = await User.findByPk(decoded.userId, {
            attributes: ['id', 'name', 'email']
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User no longer exists.'
            });
        }

        req.user = user;

        next();

    } catch (error) {
        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError'
        ) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token.'
            });
        }

        next(error);
    }
};

module.exports = authenticate;
