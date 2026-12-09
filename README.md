# AI-Powered Document Q&A Chatbot

An AI-powered chatbot that allows users to upload documents and ask questions based on their content using Retrieval-Augmented Generation (RAG).

## Tech Stack

- Frontend: React
- Backend: Node.js, Express.js
- Document Processing: Multer, PDF Parser
- Embeddings: Local Embedding Models
- Vector Database: FAISS
- LLM: To be integrated

## Project Architecture

The application follows two main pipelines:

1. **Document Ingestion:** Upload → Extract Text → Chunking → Embeddings → Vector Storage.
2. **Question Answering:** Question → Embedding → Similarity Search → Context Retrieval → LLM Response.

## Current Progress

- [x] Step 1: Project Setup and Express Server
- [ ] Step 2: Document Loader
- [ ] Step 3: Text Chunking
- [ ] Step 4: Embedding Service
- [ ] Step 5: Vector Store
- [ ] Step 6: Document Upload Pipeline
- [ ] Step 7: Question Answering Pipeline
- [ ] Step 8: React Frontend
- [ ] Step 9: Improvements
- [ ] Step 10: Deployment

## Getting Started

Backend setup:

```bash
cd server
npm install
npm run dev
```

Health check:

```text
http://localhost:5000/api/health
```

## Project Status

Currently under development.