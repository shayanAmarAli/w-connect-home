// Shared by the brief form (client checks) and postBrief (server checks). The backend itself only requires non-blank text.
export const BRIEF_LIMITS = { title: 120, descriptionMin: 20, descriptionMax: 1000 } as const;
