export const ENGAGEMENT_STORE_KEY = "site-engagement-settings";

export interface EngagementSettings {
  whatsappNudgeEnabled: boolean;
  emailCaptureEnabled: boolean;
}

export const DEFAULT_ENGAGEMENT_SETTINGS: EngagementSettings = {
  whatsappNudgeEnabled: true,
  emailCaptureEnabled: true,
};
