/** Fictional program names for dashboard sample data */
export const MOCK_PROGRAMS = {
  atlas: "Atlas Youth Works",
  meridian: "Meridian Skills Fund",
  kora: "Kora Green Ventures",
  helix: "Helix Employment Lab",
} as const

export type MockProgramName = (typeof MOCK_PROGRAMS)[keyof typeof MOCK_PROGRAMS]

export const MOCK_PROGRAM_LIST: MockProgramName[] = Object.values(MOCK_PROGRAMS)
