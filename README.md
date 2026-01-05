# Zenhub API Explorer

A tool for exploring and documenting the Zenhub GraphQL API. This project automatically fetches the GraphQL schema from Zenhub's API and generates interactive API documentation using [SpectaQL](https://github.com/anvilco/spectaql).

## Overview

This project:

1. Fetches the GraphQL introspection schema from Zenhub's public GraphQL API
2. Generates beautiful, interactive API documentation using SpectaQL
3. Serves the documentation locally for easy browsing and exploration

## Prerequisites

- Node.js (with npm)
- A Zenhub API token

## Getting Started

### 1. Create a Zenhub API Token

To use this project, you'll need a Zenhub API token. Follow these steps:

1. Go to [Zenhub Settings - Tokens](https://app.zenhub.com/settings/tokens)
2. Sign in to your Zenhub account if prompted
3. Click **"Generate New Token"** or **"Create Token"**
4. Give your token a descriptive name (e.g., "API Explorer")
5. Copy the generated token immediately (you won't be able to see it again)

### 2. Set Up Environment Variables

Create a `.env` file in the project root with your Zenhub API token:

```bash
ZENHUB_APIKEY=your_token_here
```

**Important:** Make sure `.env` is in your `.gitignore` file to avoid committing your token to version control.

### 3. Install Dependencies

```bash
npm install
```

### 4. Generate Documentation

Run the generation script to fetch the schema and generate the documentation:

```bash
npm run gen
```

This command will:

- Fetch the GraphQL introspection schema from Zenhub's API
- Save it to `docs/schema.json`
- Generate the interactive documentation in the `public/` directory

### 5. View the Documentation

Start a local server to view the generated documentation:

```bash
npm run serve
```

Then open your browser to the URL shown (typically `http://localhost:3000` or similar).

## Available Scripts

- `npm run gen` - Fetches the schema and generates the complete documentation
- `npm run intro` - Fetches the GraphQL schema from Zenhub API (saves to `docs/schema.json`)
- `npm run serve` - Serves the generated documentation locally

## Project Structure

```
zenhub-api-explorer/
├── config.yaml          # SpectaQL configuration
├── index.js             # Script to fetch GraphQL schema
├── docs/
│   └── schema.json      # Generated GraphQL introspection schema
├── public/              # Generated documentation (served statically)
└── .env                 # Your Zenhub API token (not committed)
```

## How It Works

1. **Schema Fetching** (`index.js`): Uses the Zenhub GraphQL API to perform an introspection query, which retrieves the complete schema definition including all types, queries, mutations, and subscriptions.

2. **Documentation Generation** (`config.yaml`): SpectaQL reads the schema file and generates an interactive HTML documentation site with:

   - Query explorer
   - Type definitions
   - Mutation documentation
   - Interactive GraphQL playground

3. **Local Serving**: The generated static files can be served locally for easy exploration of the API.

## Troubleshooting

- **"cannot load the ZENHUB_APIKEY env var"**: Make sure you've created a `.env` file with your token
- **HTTP 401/403 errors**: Verify your API token is valid and has the necessary permissions
- **Schema not updating**: Delete `docs/schema.json` and run `npm run gen` again

## Resources

- [Zenhub API Documentation](https://developers.zenhub.com/)
- [SpectaQL Documentation](https://github.com/anvilco/spectaql)
