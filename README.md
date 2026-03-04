# curl-to-typescript-client

Convierte comandos curl en SDK TypeScript con cliente Axios.

## Uso

```bash
npx curl-to-typescript-client "curl https://api.example.com/users -H 'Authorization: Bearer token'"
```

```bash
# Con archivo de salida
npx curl-to-typescript-client "curl https://api.com/users" -o api-client.ts
```

## API

```ts
import { parseCurl, generateFullSDK } from 'curl-to-typescript-client';

const parsed = parseCurl('curl https://api.com/users');
const sdk = generateFullSDK(parsed);
```
