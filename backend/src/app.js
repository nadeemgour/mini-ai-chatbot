
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/error.middleware');
const chatRoutes = require('./routes/chat.routes');
const authRoutes = require('./routes/auth.routes');
const conversationRoutes = require('./routes/conversation.routes');
const documentRoutes = require("./routes/document.routes");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());
app.use('/api/chat', chatRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/conversations', conversationRoutes);
app.use("/api/documents", documentRoutes);

app.use(errorHandler);
module.exports = app;
