import { Type, Static } from '@sinclair/typebox';

export const EnvSchema = Type.Object({
  NODE_ENV: Type.Union([
    Type.Literal('development'),
    Type.Literal('production'),
    Type.Literal('test'),
  ], { default: 'development' }),
  
  PORT: Type.Number({ default: 3000 }),

  // Database (Regex ensures it's a valid Postgres string)
  DATABASE_URL: Type.String({ 
    pattern: '^postgresql://.*', 
    description: 'Postgres connection string' 
  }),

  // Auth (OIDC Standard)
  OIDC_ISSUER: Type.String({ format: 'uri' }),
  OIDC_CLIENT_ID: Type.String(),
  
  // Security
  JWT_SECRET: Type.String({ minLength: 32 }),
});

export type Env = Static<typeof EnvSchema>;
