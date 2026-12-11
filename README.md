# AI-Powered Document Q&A Chatbot

An AI-powered chatbot that allows users to upload PDF and TXT documents and ask questions about their content.

The application uses **Retrieval-Augmented Generation (RAG)**, local text embeddings, vector similarity search, and Large Language Models (LLMs) to generate context-aware answers based on uploaded documents.

## Features

- Upload PDF and TXT documents (maximum 10 MB).
- Extract text from uploaded documents.
- Split extracted text into sentence-aware, overlapping chunks.
- Generate embeddings using a local Hugging Face model.
- Store document embeddings in Qdrant.
- Retrieve relevant document chunks using cosine similarity.
- Generate context-grounded answers using the OpenAI API.
- Support mock LLM responses.
- Display source document names, chunk indexes, and relevance scores.
- Support questions across multiple uploaded documents.
- Provide fallback responses when relevant information is unavailable.

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| Backend | Node.js, Express 5 |
| File Upload | Multer |
| PDF Processing | pdf-parse |
| Embeddings | Hugging Face Transformers.js |
| Embedding Model | sentence-transformers/all-MiniLM-L6-v2 |
| Vector Database | Qdrant |
| Similarity Metric | Cosine Similarity |
| LLM | OpenAI Responses API |
| Architecture | Retrieval-Augmented Generation (RAG) |

## System Architecture

The application consists of two main pipelines.

### 1. Document Ingestion Pipeline

When a user uploads a document:

1. React sends the document to the Express backend.
2. Multer handles the file upload.
3. The document loader extracts text.
4. The chunker divides the text into smaller overlapping chunks.
5. The embedding service generates a vector for each chunk.
6. Qdrant stores the embeddings and associated document metadata.

**Workflow:**

Upload → Text Extraction → Chunking → Embedding Generation → Qdrant Storage

### 2. Question Answering Pipeline

When a user asks a question:

1. The backend receives the question.
2. The embedding service converts the question into a vector.
3. Qdrant searches for similar document chunks.
4. The retrieval service filters results using a minimum similarity score of 0.28.
5. The RAG service prepares the retrieved context.
6. The selected LLM generates a context-grounded answer.
7. The backend returns the answer and source references.

**Workflow:**

Question → Query Embedding → Similarity Search → Context Retrieval → LLM Generation → Answer

## Project Structure

```text
ai-document-qa-chatbot/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ChatComposer.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   └── SourceReferences.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   │
│   │   ├── routes/
│   │   │   ├── chat.route.js
│   │   │   ├── health.route.js
│   │   │   ├── search.route.js
│   │   │   └── upload.route.js
│   │   │
│   │   ├── services/
│   │   │   ├── chunker.service.js
│   │   │   ├── document.service.js
│   │   │   ├── embedder.service.js
│   │   │   ├── llm.service.js
│   │   │   ├── loader.service.js
│   │   │   ├── mock-llm.service.js
│   │   │   ├── qdrant.service.js
│   │   │   ├── rag.service.js
│   │   │   └── retrieval.service.js
│   │   │
│   │   └── server.js
│   │
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Docker
- Git
- OpenAI API key

### 1. Clone the repository

```bash
git clone https://github.com/Rashmi92-ha/ai-document-qa-chatbot.git

cd ai-document-qa-chatbot
```

### 2. Start Qdrant

Run Qdrant using Docker:

```bash
docker run -d \
  --name qdrant \
  -p 6333:6333 \
  -p 6334:6334 \
  -v qdrant_storage:/qdrant/storage \
  qdrant/qdrant
```

Qdrant dashboard:

http://localhost:6333/dashboard

### 3. Configure the backend

```bash
cd server
npm install
```

Create your local environment file from the example:

```bash
cp .env.example .env
```

Configure the backend `.env` file:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

QDRANT_URL=http://localhost:6333
QDRANT_COLLECTION=document_chunks

LLM_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-5.4-mini

ANTHROPIC_API_KEY=
```

Replace the OpenAI API key placeholder with your own key.

### 4. Start the backend

```bash
npm run dev
```

Backend health check:

http://localhost:5000/api/health

### 5. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env
```

Configure `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 6. Start the frontend

```bash
npm run dev
```

Open:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend health |
| POST | `/api/upload` | Uploads and processes a document |
| POST | `/api/chat` | Asks questions about uploaded documents |

### Upload Document

**Endpoint:** `POST /api/upload`

Content type: `multipart/form-data`

Form field: `document`

Supported formats: PDF and TXT.

Maximum file size: 10 MB.

### Ask a Question

**Endpoint:** `POST /api/chat`

Request body:

```json
{
  "question": "What is this document about?"
}
```

Response structure:

```json
{
  "answer": "Generated answer based on document context.",
  "sources": [
    {
      "fileName": "sample.pdf",
      "chunkIndex": 0,
      "score": 0.85
    }
  ]
}
```

The response above illustrates the structure; actual answers and source values depend on the uploaded documents and retrieval results.

## Embedding Model

The application uses:

`sentence-transformers/all-MiniLM-L6-v2`

The model generates 384-dimensional embeddings for document chunks and user questions.

These vectors allow Qdrant to retrieve semantically relevant content.

## Vector Database

The project uses **Qdrant** as its vector database.

Qdrant stores document vectors and metadata, including:

- Original filename
- Chunk index
- Extracted text
- Chunk start and end positions

Cosine similarity is used for vector retrieval.

The retrieval service applies a minimum similarity threshold of 0.28.

## LLM Integration

The application supports two providers:

- **OpenAI:** Generates answers using the OpenAI Responses API.
- **Mock LLM:** Provides a mock response for development and testing.

Configure the provider using `LLM_PROVIDER`.

```env
LLM_PROVIDER=openai
```

The OpenAI API key and model are configured using `OPENAI_API_KEY` and `OPENAI_MODEL`.

## Available Scripts

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Starts backend in watch mode |
| `npm start` | Starts backend normally |

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Starts Vite development server |
| `npm run build` | Creates production build |
| `npm run lint` | Runs Oxlint |
| `npm run preview` | Previews production build |

## Security

- Keep API keys in environment variables.
- Never commit `.env` files.
- Never expose OpenAI API keys in frontend code.
- Exclude `node_modules`, build output, and uploaded documents from Git.
- Use `.env.example` files to document required configuration without exposing secrets.

## Future Improvements

- Add document deletion functionality.
- Add persistent conversation history.
- Implement authentication and user-specific document access.
- Improve document management.
- Deploy the application.

## Project Status

**Core implementation completed.**

The project includes document ingestion, text chunking, local embedding generation, Qdrant vector storage, RAG-based retrieval, OpenAI integration, and a React chatbot interface.
