import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';
import { EnvSchema } from './env.schema';

const ajv = addFormats(new Ajv({ 
  useDefaults: true, 
  coerceTypes: true, // Converts "3000" string to 3000 number
  allErrors: true 
}));

const validate = ajv.compile(EnvSchema);

export function validateEnv(config: Record<string, unknown>) {
  const valid = validate(config);

  if (!valid) {
    const errors = validate.errors
      ?.map((err) => `\n - Property: ${err.instancePath} | Message: ${err.message}`)
      .join('');
      
    throw new Error(`Invalid Environment Variables: ${errors}`);
  }

  return config;
}
