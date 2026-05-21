import { ToolDecorator as Tool, Widget, ExecutionContext, z } from '@nitrostack/core';

/**
 * GitHub Repo Card tool.
 *
 * One decorated method = MCP tool definition + input validation + a React
 * widget for rich output. The handler just fetches public data and returns a
 * plain object; NitroStack wires the rest.
 */
export class RepoTools {
  @Tool({
    name: 'get_repo',
    description:
      'Fetch live stats for a public GitHub repository and render them as a card. ' +
      'Use when the user asks about a repo, e.g. "look up vercel/next.js".',
    inputSchema: z.object({
      repo: z
        .string()
        .regex(/^[^/\s]+\/[^/\s]+$/, 'Use "owner/name" format, e.g. "facebook/react"')
        .describe('Repository in "owner/name" format, e.g. "facebook/react"'),
    }),
    examples: {
      request: { repo: 'nitrocloudofficial/nitrostack' },
      response: {
        full_name: 'nitrocloudofficial/nitrostack',
        description: 'The full-stack TypeScript framework for MCP servers.',
        stars: 119,
        forks: 8,
        open_issues: 3,
        language: 'TypeScript',
        url: 'https://github.com/nitrocloudofficial/nitrostack',
      },
    },
  })
  @Widget('repo-card')
  async getRepo(input: { repo: string }, ctx: ExecutionContext) {
    ctx.logger.info('Fetching GitHub repo', { repo: input.repo });

    const res = await fetch(`https://api.github.com/repos/${input.repo}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'nitrostack-demo' },
    });

    if (res.status === 404) {
      throw new Error(`Repository "${input.repo}" not found. Check the owner/name spelling.`);
    }
    if (!res.ok) {
      throw new Error(`GitHub API error (${res.status}). Try again in a moment.`);
    }

    const r: any = await res.json();

    return {
      full_name: r.full_name,
      description: r.description ?? 'No description provided.',
      stars: r.stargazers_count,
      forks: r.forks_count,
      open_issues: r.open_issues_count,
      language: r.language ?? 'Unknown',
      owner_avatar: r.owner?.avatar_url ?? null,
      url: r.html_url,
      updated_at: r.pushed_at,
    };
  }
}
