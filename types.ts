
export enum AppStep {
  WELCOME,
  MISSION_QUESTIONS,
  MISSION_RESULT,
  HOTEL_DIAGNOSIS,
  DASHBOARD,
  POST_STAY_ACTION
}

export interface UserPreferences {
  timing: string;
  companion: string;
  nextSearch: string;
}

export interface DiagnosisResult {
  hotelName: string;
  description: string;
  imageUrl: string;
  matchType: string;
}
