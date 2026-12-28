
const validateRegistration = (req, res, next) => {
    const { name, email, password } = req.body;
    if (
        typeof name !== 'string' ||
        !name.trim() ||
        typeof email !== 'string' ||
        !email.trim() ||
        typeof password !== 'string' ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: 'Name, email and password are required.'
        });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: 'Name cannot exceed 100 characters.'
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email.'
        });
    }

    if (password.length < 8 || password.length > 72) {
        return res.status(400).json({
            success: false,
            message: 'Password must be between 8 and 72 characters.'
        });
    }

    next();
};

const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (
        typeof email !== 'string' ||
        !email.trim() ||
        typeof password !== 'string' ||
        !password
    ) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required.'
        });
    }

    next();
};

module.exports = {
    validateRegistration,
    validateLogin
};
