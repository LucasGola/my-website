export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  languages: Record<string, number>;
}

const GITHUB_USER = 'lucasgola';

/**
 * Fetches the user's public repos + per-repo languages server-side.
 * Runs only on the server (Server Component), so GITHUB_TOKEN never
 * reaches the client — unlike the old client-side fetch in the v1 SPA.
 * Revalidated hourly via Next's fetch cache (ISR-style), not on every request.
 */
export async function getRepositories(): Promise<Repository[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = { Accept: 'application/vnd.github.v3+json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `GitHub API error: ${res.status}`);
  }

  const repos: Omit<Repository, 'languages'>[] = await res.json();

  const withLanguages = await Promise.all(
    repos.map(async (repo) => {
      try {
        const languagesRes = await fetch(
          `https://api.github.com/repos/${GITHUB_USER}/${repo.name}/languages`,
          { headers, next: { revalidate: 3600 } },
        );
        const languages = languagesRes.ok ? await languagesRes.json() : {};
        return { ...repo, languages };
      } catch {
        return { ...repo, languages: {} };
      }
    }),
  );

  return withLanguages;
}
