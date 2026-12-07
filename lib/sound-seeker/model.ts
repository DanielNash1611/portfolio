const retiredModels = new Set(["gpt-5", "gpt-5-2025-08-07"]);
export const DEFAULT_SOUND_SEEKER_MODEL = "gpt-6.2-sol";

export function getSoundSeekerModel(env: Record<string, string | undefined> = process.env): string {
  const configuredModel = env.OPENAI_MODEL?.trim();
  return configuredModel && !retiredModels.has(configuredModel)
    ? configuredModel
    : DEFAULT_SOUND_SEEKER_MODEL;
}
