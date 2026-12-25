# Expats.fi

Expats.fi is a practical resource library and directory of expat-owned businesses in Finland. The application combines a Next.js frontend with an embedded Payload CMS admin.

## Stack

- Next.js and React
- Payload CMS
- PostgreSQL
- S3-compatible object storage for uploaded media
- Railway deployment from the `main` branch

## Local development

Copy the required environment values into `.env.local`:

```dotenv
DATABASE_URL=postgresql://...
PAYLOAD_SECRET=replace-with-a-long-random-value
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

For S3-compatible media storage, also provide `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, and `S3_FORCE_PATH_STYLE`.

For a new local copy, create a dedicated empty PostgreSQL database on loopback. Use a user with schema creation rights. Leave S3 disabled while loading the local data.

```sh
npm ci
npm run setup:local
npm run dev
```

Run `setup:local` once before the first dev server starts. It reads `.env.local` and honours existing environment variables. Historical content imports use today’s collection fields, so this command builds their tables before it runs those imports. It rejects non-local URLs, connection options and populated public schemas. Use a fresh database if the initial import was interrupted. The setup command never resets an existing database.

For a populated database, take a backup, apply pending migrations against the intended database with `npm run payload -- migrate` and start the dev server. Supply the connection and secret in the CLI environment. The first visit to `/admin/` on a new local installation lets you create the first user.

The site is available at `http://localhost:3000` and Payload at `http://localhost:3000/admin`.

## Content and migrations

Articles, businesses, media, and users are managed through Payload. Members can save published articles to their account; database migrations live in `src/migrations`. The seed migration preserves the initial 11 articles and 3 business listings from the previous site.

Useful commands:

```sh
npm run payload -- migrate:create
npm run generate:types
npm run generate:importmap
```

## Verification

```sh
npm run lint
npm run build
npm start
```

The production health endpoint is `/api/health`.
