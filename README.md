# Mini AI Chatbot

An AI-powered chatbot that allows users to upload documents and ask questions about their content using Retrieval-Augmented Generation (RAG).

Built with React, Node.js, Express, MySQL, Sequelize, ChromaDB, and Ollama.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected API routes

### AI Chat
- Chat with AI using natural language
- Create and manage conversations
- View conversation history
- Rename and delete conversations
- Regenerate AI responses
- Copy AI responses
- Conversation summarization

### Document Management
- Upload PDF and TXT documents
- Extract text from uploaded documents
- Split documents into smaller chunks
- Generate text embeddings
- Delete uploaded documents

### RAG (Retrieval-Augmented Generation)
- Retrieve relevant document content
- Generate answers using retrieved information
- User-level document isolation
- Vector search using ChromaDB

### AI Model Support
- Ollama for local AI inference
- Provider-based AI architecture designed to support multiple AI providers

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MySQL |
| ORM | Sequelize |
| Authentication | JWT, bcryptjs |
| Vector Database | ChromaDB |
| Local LLM | Ollama |
| Embeddings | nomic-embed-text |
| Document Processing | PDF and TXT extraction |

## Application Architecture

```text
mini-ai-chatbot/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── database/
│   │   │   ├── config/
│   │   │   ├── models/
│   │   │   ├── migrations/
│   │   │   └── seeders/
│   │   ├── helpers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── ai/
│   │   └── utils/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── README.md
```

## How RAG Works

The application uses Retrieval-Augmented Generation to answer questions based on uploaded documents.

1. User uploads a PDF or TXT document.
2. Backend extracts the document text.
3. Text is divided into smaller chunks.
4. Ollama generates embeddings for each chunk.
5. Embeddings are stored in ChromaDB.
6. User asks a question.
7. The question is converted into an embedding.
8. ChromaDB retrieves relevant document chunks belonging to that user.
9. Retrieved information is sent to the AI model.
10. AI generates a response using the retrieved context.

## Installation and Setup

### Prerequisites

Install the following:

- Node.js
- MySQL
- Docker
- Ollama

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd mini-ai-chatbot
```

### 2. Start ChromaDB

Start your ChromaDB Docker container using your configured port and persistent storage.

### 3. Configure Ollama

Install Ollama and download the required models:

```bash
ollama pull qwen3:4b-instruct-2507-q4_K_M
ollama pull nomic-embed-text
```

Start the Ollama service.

### 4. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file using your project's actual environment variable names.

Configure your MySQL connection, JWT secret, AI provider, Ollama settings, and ChromaDB connection.

Run database migrations:

```bash
npm run db:migrate
```

Start the backend:

```bash
npm run dev
```

### 5. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed by Vite in your browser.

## API Overview

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile |

### Chat

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat/message` | Send message |
| POST | `/api/chat/:conversationId/regenerate` | Regenerate response |

### Conversations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/conversations` | Get conversations |
| GET | `/api/conversations/:id/messages` | Get messages |
| PATCH | `/api/conversations/:id` | Rename conversation |
| DELETE | `/api/conversations/:id` | Delete conversation |

### Documents

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/documents/upload` | Upload document |
| GET | `/api/documents` | Get documents |
| DELETE | `/api/documents/:id` | Delete document |

## Security

- JWT-based authentication
- Password hashing
- Protected routes
- User-specific conversation access
- User-specific document retrieval

## Screenshots

Add screenshots of your application here.

Suggested screenshots:

- Login page
- Registration page
- Chat interface
- Document management page
- AI-generated response

## Future Improvements

- Streaming AI responses
- Support for additional document formats
- Improved document search
- More AI provider integrations
- Deployment to a cloud server
- Automated testing

## License

This project is currently developed as a personal learning and portfolio project.