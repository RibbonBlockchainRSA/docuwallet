const ROOT_URL =
  process.env.NEXT_PUBLIC_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

/**
 * MiniApp configuration object. Must follow the Farcaster MiniApp specification.
 *
 * @see {@link https://miniapps.farcaster.xyz/docs/guides/publishing}
 */
export const minikitConfig = {
  accountAssociation: {
    header: "eyJmaWQiOi0xLCJ0eXBlIjpudWxsLCJrZXkiOiIweDYwRGRhNjU2YzdmYTIwNjUwODlkMjQwOWVlNzBGZmViODc3RDM2M0MifQ",
    payload: "eyJkb21haW4iOiJ3YWl0bGlzdC1taW5pLWFwcC1nYW1tYS1laWdodC52ZXJjZWwuYXBwIn0",
    signature: "MHgwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjYwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwYzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxNzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDE4MTdhMzk0ZTZhZjJjZDA5ZGMwOTQzZTcxZjhkNmU0OTkyZjc2YTBjYzE2Mjk4MDM1NmUyZjUzYWI5NDA1YzA1NDliYTY3MmE0ODI2MGY2MTgyZWRiY2E1ZjMyMDRjMzEwYTg4ZWIzNjQxYWI4OTFmMDgwMDkxM2E3MzM0ZmViYzAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMjVmMTk4MDg2YjJkYjE3MjU2NzMxYmM0NTY2NzNiOTZiY2VmMjNmNTFkMWZiYWNkZDdjNDM3OWVmNjU0NjU1NzJmMDUwMDAwMDAyNjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwZjc3YjIyNzQ3OTcwNjUyMjNhMjI3NzY1NjI2MTc1NzQ2ODZlMmU2NzY1NzQyMjJjMjI2MzY4NjE2YzZjNjU2ZTY3NjUyMjNhMjI3MDU0Mzk0NDU2NTQ0MzU4N2E0ZDRiNmUzNjU5Mzc0YjU4Mzg1MDRmNGI2NjZmNjE2YjZhNDM2MTc5MmQzNTc0MzI0Zjc1MzIyZDM5Njk0NzMyN2E0OTIyMmMyMjZmNzI2OTY3Njk2ZTIyM2EyMjY4NzQ3NDcwNzMzYTJmMmY2YjY1Nzk3MzJlNjM2ZjY5NmU2MjYxNzM2NTJlNjM2ZjZkMjIyYzIyNjM3MjZmNzM3MzRmNzI2OTY3Njk2ZTIyM2E2NjYxNmM3MzY1MmMyMjZmNzQ2ODY1NzI1ZjZiNjU3OTczNWY2MzYxNmU1ZjYyNjU1ZjYxNjQ2NDY1NjQ1ZjY4NjU3MjY1MjIzYTIyNjQ2Zjc0MjA2ZTZmNzQyMDYzNmY2ZDcwNjE3MjY1MjA2MzZjNjk2NTZlNzQ0NDYxNzQ2MTRhNTM0ZjRlMjA2MTY3NjE2OTZlNzM3NDIwNjEyMDc0NjU2ZDcwNmM2MTc0NjUyZTIwNTM2NTY1MjA2ODc0NzQ3MDczM2EyZjJmNjc2ZjZmMmU2NzZjMmY3OTYxNjI1MDY1NzgyMjdkMDAwMDAwMDAwMDAwMDAwMDAwMDA"
  },
  frame: {
    version: "1",
    name: "OnChain Checklist", 
    subtitle: "Decentralized Task Management", 
    description: "Manage your tasks and checklists on the blockchain with permanent, verifiable records",
    screenshotUrls: [`${ROOT_URL}/screenshot-portrait.png`],
    iconUrl: `${ROOT_URL}/blue-icon.png`,
    splashImageUrl: `${ROOT_URL}/blue-hero.png`,
    splashBackgroundColor: "#000000",
    homeUrl: ROOT_URL,
    webhookUrl: `${ROOT_URL}/api/webhook`,
    primaryCategory: "productivity",
    tags: ["productivity", "blockchain", "tasks", "checklist", "onchain"],
    heroImageUrl: `${ROOT_URL}/blue-hero.png`, 
    tagline: "Your tasks, secured on-chain forever",
    ogTitle: "OnChain Checklist - Decentralized Task Management",
    ogDescription: "Manage your tasks and checklists on the blockchain with permanent, verifiable records",
    ogImageUrl: `${ROOT_URL}/blue-hero.png`,
  },
} as const;

