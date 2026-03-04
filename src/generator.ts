import { ParsedCurl } from './parser';

export function generateAxiosClient(parsed: ParsedCurl): string {
  let baseUrl = parsed.url;
  try {
    baseUrl = new URL(parsed.url).origin;
  } catch { /* keep full url */ }
  const headersStr = JSON.stringify(parsed.headers, null, 2);
  const dataLine = parsed.body && !['GET', 'HEAD'].includes(parsed.method)
    ? `    data: ${parsed.body.startsWith('{') ? parsed.body : JSON.stringify(parsed.body)},\n`
    : '';
  return `import axios from 'axios';

const client = axios.create({
  baseURL: '${baseUrl}',
  headers: ${headersStr}
});

export async function request() {
  const response = await client({
    method: '${parsed.method.toLowerCase()}',
    url: '${parsed.url.replace(baseUrl, '').replace(new RegExp('^//'), '/') || '/'}',
${dataLine}  });
  return response.data;
}

export default client;
`;
}

export function generateTypescriptTypes(parsed: ParsedCurl): string {
  return `// Tipos para la API - actualizar según el response real
export interface ApiResponse {
  // Definir estructura del response
  data: unknown;
}

export interface ApiError {
  message: string;
  code?: number;
}
`;
}

export function generateFullSDK(parsed: ParsedCurl): string {
  const axiosClient = generateAxiosClient(parsed);
  const types = generateTypescriptTypes(parsed);
  return `${types}

${axiosClient}
`;
}
