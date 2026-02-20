const urlDatabase: Record<string, string> = {};

export function getUrl(alias: string): string | undefined {
  return urlDatabase[alias];
}

export function setUrl(alias: string, url: string): boolean {
  if (urlDatabase[alias]) {
    return false;
  }
  urlDatabase[alias] = url;
  return true;
}

export function getAllUrls(): Record<string, string> {
  return urlDatabase;
}
