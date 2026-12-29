// Content that needs Raaj Tomar's approval before it goes live (first-person quote, fees wording,
// new course facts). Production builds hide it; the staging build (ng build --configuration staging)
// swaps in release.config.staging.ts, which shows it with a yellow "Needs approval" label.
export const SHOW_PENDING = false;
export const STAGING = false;
