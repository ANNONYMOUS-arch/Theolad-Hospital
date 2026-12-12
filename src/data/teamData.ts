export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  qualifications: string;
  biography: string;
  portraitUrl?: string;
  portraitAlt?: string;
}

/**
 * Editable Medical Team Registry
 * ---------------------------------------------------------------------------
 * Hospital management should populate this array only with verified names,
 * official designations, approved qualifications, biographies, and supplied
 * portraits of Theolad Hospital doctors and healthcare professionals.
 *
 * Leave empty until profiles are formally approved by hospital management.
 */
export const verifiedTeamMembers: TeamMember[] = [];
