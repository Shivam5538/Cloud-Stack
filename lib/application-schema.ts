export interface ResumeFileMeta {
  name: string;
  size: number;
  type: string;
  rawFile?: File;
}

export interface ApplicationFormData {
  // Step 1: Basics
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  city: string;
  // Step 2: Role
  role: string;
  department: string;
  employmentType: string;
  workMode: string;
  noticePeriod: string;
  salaryMin: number;
  salaryMax: number;
  // Step 3: Experience
  yearsExperience: number;
  currentCompany: string;
  currentRole: string;
  skills: string[];
  education: string;
  // Step 4: Portfolio
  portfolioUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  dribbbleUrl: string;
  resume: ResumeFileMeta | null;
  coverNote: string;
  // Step 5: Review
  consent: boolean;
  honeypot: string;
}

export type FieldErrors = Partial<Record<keyof ApplicationFormData, string>>;

export function createInitialApplicationData(
  defaultRole?: string,
  defaultDepartment?: string
): ApplicationFormData {
  return {
    fullName: '',
    email: '',
    countryCode: '+1',
    phone: '',
    city: '',
    role: defaultRole ?? '',
    department: defaultDepartment ?? '',
    employmentType: 'Full-time',
    workMode: 'Remote',
    noticePeriod: '1 month',
    salaryMin: 90,
    salaryMax: 160,
    yearsExperience: 3,
    currentCompany: '',
    currentRole: '',
    skills: [],
    education: 'Bachelors',
    portfolioUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    dribbbleUrl: '',
    resume: null,
    coverNote: '',
    consent: false,
    honeypot: '',
  };
}

const URL_REGEX = /^https?:\/\/.+\..+/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStep(
  step: number,
  data: ApplicationFormData
): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 0) {
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const digits = data.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter 7–15 phone digits.';
    }
    if (!data.city.trim()) {
      errors.city = 'Current city is required.';
    }
  }

  if (step === 1) {
    if (!data.role.trim()) {
      errors.role = 'Please select a role.';
    }
    if (!data.employmentType) {
      errors.employmentType = 'Select an employment type.';
    }
    if (!data.workMode) {
      errors.workMode = 'Select a preferred work mode.';
    }
    if (!data.noticePeriod) {
      errors.noticePeriod = 'Select your notice period.';
    }
  }

  if (step === 2) {
    if (!data.currentCompany.trim()) {
      errors.currentCompany = 'Current or last company is required.';
    }
    if (!data.currentRole.trim()) {
      errors.currentRole = 'Current or last role is required.';
    }
    if (data.skills.length === 0) {
      errors.skills = 'Add at least one key skill.';
    }
  }

  if (step === 3) {
    if (data.portfolioUrl.trim() && !URL_REGEX.test(data.portfolioUrl.trim())) {
      errors.portfolioUrl = 'Include https:// in your portfolio URL.';
    }
    if (data.githubUrl.trim() && !URL_REGEX.test(data.githubUrl.trim())) {
      errors.githubUrl = 'Include https:// in your GitHub URL.';
    }
    if (data.linkedinUrl.trim() && !URL_REGEX.test(data.linkedinUrl.trim())) {
      errors.linkedinUrl = 'Include https:// in your LinkedIn URL.';
    }
    if (data.dribbbleUrl.trim() && !URL_REGEX.test(data.dribbbleUrl.trim())) {
      errors.dribbbleUrl = 'Include https:// in your Dribbble/Behance URL.';
    }
    if (!data.resume) {
      errors.resume = 'Please attach your resume (PDF or DOC/DOCX, max 5 MB).';
    }
  }

  if (step === 4) {
    if (!data.consent) {
      errors.consent = 'Please confirm your consent to proceed.';
    }
  }

  return errors;
}

export function calculateCompleteness(data: ApplicationFormData): number {
  let score = 0;
  if (data.fullName.trim()) score += 10;
  if (EMAIL_REGEX.test(data.email.trim())) score += 10;
  if (data.phone.replace(/\D/g, '').length >= 7) score += 8;
  if (data.city.trim()) score += 7;
  if (data.role.trim()) score += 10;
  if (data.employmentType && data.workMode) score += 8;
  if (data.currentCompany.trim() && data.currentRole.trim()) score += 12;
  if (data.skills.length > 0) score += 10;
  if (data.portfolioUrl.trim() || data.githubUrl.trim() || data.linkedinUrl.trim())
    score += 10;
  if (data.resume) score += 10;
  if (data.consent) score += 5;
  return Math.min(100, score);
}
