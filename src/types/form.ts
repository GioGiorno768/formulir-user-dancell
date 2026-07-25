export type BudgetOption = '1-2 Juta' | '2-3 Juta' | '3-5 Juta' | '6-10 Juta' | '10-99 Juta';

export interface LeadFormData {
  budget: BudgetOption | '';
  nama: string;
  alamat: string;
  nomor_telepon: string;
  hp_dipakai: string;
  hp_dibeli: string;
}

export type StepType = 1 | 2 | 3;
