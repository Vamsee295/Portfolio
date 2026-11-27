import { profile } from "../../data/profile";
import Heatmap, { type Day } from "./Heatmap";

const username = profile.social.github.split("/").filter(Boolean).pop()!;

/** Last year of public contributions, refreshed at most once a day. */
async function getContributions(): Promise<{ total: number; days: Day[] } | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const json: { total: { lastYear: number }; contributions: Day[] } = await res.json();
    return { total: json.total.lastYear, days: json.contributions };
  } catch {
    return null;
  }
}

export default async function GitHubActivity() {
  const data = await getContributions();
  return <Heatmap data={data} username={username} profileUrl={profile.social.github} />;
}
