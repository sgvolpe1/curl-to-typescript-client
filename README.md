# curl-to-typescript-client

Converts curl commands into TypeScript SDK with Axios client.

## Usage

```bash
npx curl-to-typescript-client "curl https://api.example.com/users -H 'Authorization: Bearer token'"
```

```bash
# With output file
npx curl-to-typescript-client "curl https://api.com/users" -o api-client.ts
```

## API

```ts
import { parseCurl, generateFullSDK } from 'curl-to-typescript-client';

const parsed = parseCurl('curl https://api.com/users');
const sdk = generateFullSDK(parsed);
```
