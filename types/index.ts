/**
 * Status of a property unit.
 */
export type UnitStatus = 'available' | 'occupied' | 'maintenance' | 'reserved';

/**
 * Status of a tenant's lease or application.
 */
export type TenantStatus = 'pending' | 'active' | 'rejected' | 'past';

/**
 * Status of a payment or invoice.
 */
export type PaymentStatus = 'paid' | 'pending' | 'overdue' | 'failed' | 'partial';

/**
 * Type of property.
 */
export type PropertyType = 'apartment' | 'house' | 'commercial' | 'studio' | 'duplex';

export interface Landlord {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Property {
  id: string;
  landlordId: string;
  name: string;
  address: string;
  city: string;
  region: string; // e.g., Greater Accra
  type: PropertyType;
  totalUnits: number;
  imageUrl?: string;
  amenities: string[];
  createdAt: string;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string; // e.g., A1, 102
  floor?: number;
  bedrooms: number;
  bathrooms: number;
  rentAmount: number; // Monthly rent
  currency: 'GHS' | 'USD';
  status: UnitStatus;
  sizeSqft?: number;
  features: string[];
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string; // Ghanaian phone number format: +233...
  idType?: 'Ghana Card' | 'Passport' | 'Driver License';
  idNumber?: string;
  status: TenantStatus;
  occupation?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  createdAt: string;
}

export interface TenancyAgreement {
  id: string;
  unitId: string;
  tenantId: string;
  startDate: string;
  endDate: string;
  depositAmount: number;
  rentAmount: number; // Agreed rent at time of signing
  paymentCycle: 'monthly' | 'quarterly' | 'bi-annually' | 'annually';
  documents: string[]; // IDs or URLs to signed documents
  status: 'active' | 'expired' | 'terminated';
}

export interface Payment {
  id: string;
  tenantId: string;
  unitId: string;
  agreementId: string;
  amount: number;
  currency: 'GHS' | 'USD';
  date: string;
  status: PaymentStatus;
  method: 'Momo' | 'Bank Transfer' | 'Cash' | 'Card';
  reference?: string; // Transaction reference
  periodCovered: {
    from: string;
    to: string;
  };
  invoiceNumber: string;
}

export interface InvoiceItem {
  id: string;
  invoiceId: string;
  description: string;
  amount: number;
}

export interface Document {
  id: string;
  name: string;
  type: 'Agreement' | 'Receipt' | 'ID' | 'Utility' | 'Other';
  fileUrl: string;
  uploadDate: string;
  relatedId?: string; // ID of Tenant, Property, or Payment
}

/**
 * UI-specific types for cards and summaries
 */
export interface RentCard {
  propertyName: string;
  unitNumber: string;
  tenantName: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
}
