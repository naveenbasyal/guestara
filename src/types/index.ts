export enum TaxType {
  PERCENTAGE = "percentage",
  FIXED = "fixed",
}

export interface ICategory {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  taxType?: TaxType;
}

export interface ISubCategory {
  name: string;
  image: string;
  description: string;
  taxApplicability?: boolean;
  tax?: number;
  categoryId: string;
}

export interface IItem {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  baseAmount: number;
  discount: number;
  totalAmount: number;
  categoryId?: string;
  subCategoryId?: string;
}
