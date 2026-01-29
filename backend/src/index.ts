import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import express from 'express'
import cors from 'cors'
import { typeDefs } from './graphql/typeDefs'
import { resolvers } from './graphql/resolvers'
import { createContext, Context } from './graphql/context'

async function bootstrap() {
  const app = express()

  const server = new ApolloServer<Context>({
    typeDefs,
    resolvers,
  })

  await server.start()

  app.use(
    '/graphql',
    cors<cors.CorsRequest>({
      origin: '*',
      credentials: true,
    }),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }) => createContext({ req }),
    }) as unknown as express.RequestHandler
  )

  const PORT = process.env.PORT || 4000

  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`)
  })
}

bootstrap()
