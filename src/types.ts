export type Language = 'en' | 'es';

export type ExampleKey = 'whitePorch' | 'amberShielded' | 'phoneBeach';

export type ErrorType = 'noInput' | 'imageRead' | 'apiPhotoFail' | 'apiGeneralFail';

export interface LocalizedAssessment {
  statusLabel: string;
  explanation: string;
  easyFix: string;
  badge?: string | null;
}

export interface LightCheckResult {
  isTurtleSafe: boolean;
  en: LocalizedAssessment;
  es: LocalizedAssessment;
}
