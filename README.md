# Second Brain

A personal knowledge management prototype for capturing links and notes, organizing content with tags, sharing collections and exploring AI-assisted retrieval and summarization.

## Architecture

- React and TypeScript frontend using Vite.
- Express and TypeScript backend with authentication and content routes.
- MongoDB for users, content, tags and stored vectors.
- Gemini integration for YouTube content summarization.
- A deterministic SHA-256-based vector generator for local retrieval experiments.

## Run locally

Install a compatible Node.js version and configure a MongoDB database. From the repository root:

```sh
cd backend
npm ci
cp .env.example .env
npm run dev
```

Configure the MongoDB URI and JWT secret in the backend environment file. Set `GEMINI_API_KEY` on the server to enable provider-dependent summarization. Configure a MongoDB vector search index named `vector_index` for the content embeddings if testing vector search.

In a second terminal:

```sh
cd frontend
npm ci
npm run dev
```

Set `VITE_API_HOST` to the backend API host as needed. See [deployment notes](DEPLOYMENT.md) for additional configuration.

## Research direction and limitations

The current 64-dimensional vectors are derived from cryptographic hashes. They are deterministic, but do not capture semantic similarity. They should be treated as a placeholder baseline, not as a semantic embedding model. A useful next experiment is to compare keyword retrieval and genuine semantic embeddings on a labeled set of personal knowledge queries, reporting recall at k and response latency.

No retrieval benchmark or user study is reported here. External summarization requires credentials and is affected by provider availability.

## Development

The frontend provides `npm run lint` and `npm run build`. The backend provides `npm run build`. Do not commit credentials or private knowledge data.
