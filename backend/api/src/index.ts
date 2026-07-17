import { cors } from 'hono/cors'
import { Hono } from 'hono'

/** Extend via `pnpm cf-typegen` in this package (`worker-configuration.d.ts`). */
type Bindings = CloudflareBindings

const app = new Hono<{ Bindings: Bindings }>()

const devOrigins = new Set([
  'http://localhost:8081',
  'http://127.0.0.1:8081',
  'http://localhost:19006',
  'http://127.0.0.1:19006',
  'http://localhost:8082',
  'http://127.0.0.1:8082',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
])

app.use(
  '*',
  cors({
    origin: (origin) => {
      if (!origin) return ''
      if (devOrigins.has(origin)) return origin
      return ''
    },
  })
)

app.get('/', (c) =>
  c.json({
    service: 'stock-api',
    version: '0.0.1',
  })
)

app.get('/v1/hello', (c) =>
  c.json({
    ok: true,
    message: 'Hello Hono!',
  })
)

app.get('/v1/request', (c) => {
  const id = c.req.query('id');
  return c.json({
    ok: true,
    message: id,
  })
})

app.get('/v1/requests/:id', (c) => {
  const id = c.req.param('id');
  return c.json({
    ok: true,
    message: id,
  })
})

app.get('/entry/:id/comment/:commentId', async (c) => {
  const { id, commentId } = c.req.param()
  return c.json({
    ok: true,
    message: `${id}-${commentId}`,
  })
})

app.get('/search', async (c) => {
  // tags will be string[]
  const tags = c.req.queries('tags')
  // ...
  return c.json({
    ok: true,
    message: tags,
  })
})

export default app
