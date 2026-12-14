export const inquirySources = ["home", "contact"] as const;
export type InquirySource = (typeof inquirySources)[number];

export const inquiryStatuses = ["new", "contacted", "closed"] as const;
export type InquiryStatus = (typeof inquiryStatuses)[number];

export interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  propertyType: string;
  monthlyBill: string | null;
  source: InquirySource;
  status: InquiryStatus;
  createdAt: string;
}
