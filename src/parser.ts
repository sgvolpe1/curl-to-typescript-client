export interface ParsedCurl {
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
}

export function parseCurl(curlCommand: string): ParsedCurl {
  const result: ParsedCurl = {
    url: '',
    method: 'GET',
    headers: {}
  };

  let str = curlCommand.trim();
  if (!str.toLowerCase().startsWith('curl')) {
    throw new Error('El comando debe empezar con curl');
  }
  str = str.slice(4).trim();

  const args: string[] = [];
  let inQuotes = false;
  let quoteChar = '';
  let current = '';
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (inQuotes) {
      if (c === quoteChar && str[i - 1] !== '\\') {
        inQuotes = false;
        args.push(current);
        current = '';
      } else {
        current += c;
      }
    } else if (c === '"' || c === "'") {
      inQuotes = true;
      quoteChar = c;
    } else if (c === ' ' && !current) {
      continue;
    } else if (c === ' ' && current.startsWith('-')) {
      args.push(current);
      current = '';
    } else if (c === ' ' && current) {
      args.push(current);
      current = '';
    } else {
      current += c;
    }
  }
  if (current) args.push(current);

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '-X' || arg === '--request') {
      result.method = (args[++i] || 'GET').toUpperCase();
    } else if (arg === '-H' || arg === '--header') {
      const header = args[++i] || '';
      const idx = header.indexOf(':');
      if (idx > 0) {
        const key = header.slice(0, idx).trim();
        const val = header.slice(idx + 1).trim();
        result.headers[key] = val;
      }
    } else if (arg === '-d' || arg === '--data' || arg === '--data-raw') {
      result.body = args[++i] || '';
    } else if (arg === '-u' || arg === '--user') {
      const creds = args[++i] || '';
      const b64 = Buffer.from(creds).toString('base64');
      result.headers['Authorization'] = `Basic ${b64}`;
    } else if (arg === '-b' || arg === '--cookie') {
      result.headers['Cookie'] = args[++i] || '';
    } else if (!arg.startsWith('-') && !result.url) {
      result.url = arg.replace(/^["']|["']$/g, '');
    }
  }

  if (!result.url) throw new Error('URL no encontrada en el comando curl');
  return result;
}
