import React, { useState } from 'react';
import type { LeadFormData, BudgetOption } from '../types/form';
import { ArrowLeft, Send, AlertCircle, CheckCircle2 } from 'lucide-react';

interface StepFormProps {
  selectedBudget: BudgetOption;
  formData: LeadFormData;
  onChange: (field: keyof LeadFormData, value: string) => void;
  onBack: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  errorMessage: string | null;
}

export const StepForm: React.FC<StepFormProps> = ({
  selectedBudget,
  formData,
  onChange,
  onBack,
  onSubmit,
  isSubmitting,
  errorMessage,
}) => {
  const [validated, setValidated] = useState(false);

  const handleSubmitInternal = (e: React.FormEvent) => {
    e.preventDefault();
    setValidated(true);

    if (
      formData.nama.trim() &&
      formData.nomor_telepon.trim() &&
      formData.alamat.trim() &&
      formData.hp_dipakai.trim() &&
      formData.hp_dibeli.trim()
    ) {
      onSubmit(e);
    }
  };

  return (
    <div className="w-full space-y-6 animate-slide-right max-w-md mx-auto pt-2">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-900 transition-colors font-normal cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ubah Pilihan Budget</span>
        </button>

        <span className="text-xs text-slate-600 font-normal px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200">
          Budget: <strong className="text-red-900 font-medium">Rp {selectedBudget.replace('-', ' - ')}</strong>
        </span>
      </div>

      {/* Main Form Title */}
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-light text-slate-800 tracking-normal font-display">
          Isi <span className="font-semibold text-red-900">Form Data Diri</span>
        </h2>
        <p className="text-xs text-slate-500 font-light">
          Silakan lengkapi informasi di bawah ini
        </p>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <p className="font-normal">{errorMessage}</p>
        </div>
      )}

      {/* Clean Minimal Form Fields */}
      <form onSubmit={handleSubmitInternal} className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        {/* Field 1: Nama */}
        <div className="space-y-1">
          <label className="block text-xs font-normal text-slate-600">
            Nama Lengkap <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Masukkan nama lengkap"
            value={formData.nama}
            onChange={(e) => onChange('nama', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 font-normal focus:border-red-900 focus:ring-1 focus:ring-red-900/20 focus:outline-none transition-all"
          />
          {validated && !formData.nama.trim() && (
            <p className="text-[11px] text-red-600 font-light">Nama lengkap wajib diisi.</p>
          )}
        </div>

        {/* Field 2: Nomor Telepon / WA */}
        <div className="space-y-1">
          <label className="block text-xs font-normal text-slate-600">
            Nomor WhatsApp / Telepon <span className="text-red-600">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="0812xxxxxxx"
            value={formData.nomor_telepon}
            onChange={(e) => onChange('nomor_telepon', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 font-normal focus:border-red-900 focus:ring-1 focus:ring-red-900/20 focus:outline-none transition-all"
          />
          {validated && !formData.nomor_telepon.trim() && (
            <p className="text-[11px] text-red-600 font-light">Nomor telepon wajib diisi.</p>
          )}
        </div>

        {/* Field 3: Alamat */}
        <div className="space-y-1">
          <label className="block text-xs font-normal text-slate-600">
            Alamat Lengkap <span className="text-red-600">*</span>
          </label>
          <textarea
            required
            rows={2}
            placeholder="Masukkan alamat domisili"
            value={formData.alamat}
            onChange={(e) => onChange('alamat', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 font-normal focus:border-red-900 focus:ring-1 focus:ring-red-900/20 focus:outline-none transition-all resize-none"
          />
          {validated && !formData.alamat.trim() && (
            <p className="text-[11px] text-red-600 font-light">Alamat wajib diisi.</p>
          )}
        </div>

        {/* Two Column Row for HP Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Field 4: HP yang Dipakai */}
          <div className="space-y-1">
            <label className="block text-xs font-normal text-slate-600">
              HP yang Dipakai <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Samsung A52"
              value={formData.hp_dipakai}
              onChange={(e) => onChange('hp_dipakai', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 font-normal focus:border-red-900 focus:ring-1 focus:ring-red-900/20 focus:outline-none transition-all"
            />
            {validated && !formData.hp_dipakai.trim() && (
              <p className="text-[11px] text-red-600 font-light">HP saat ini wajib diisi.</p>
            )}
          </div>

          {/* Field 5: HP yang Ingin Dibeli */}
          <div className="space-y-1">
            <label className="block text-xs font-normal text-slate-600">
              HP yang Ingin Dibeli <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="iPhone 13"
              value={formData.hp_dibeli}
              onChange={(e) => onChange('hp_dibeli', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-800 placeholder-slate-400 font-normal focus:border-red-900 focus:ring-1 focus:ring-red-900/20 focus:outline-none transition-all"
            />
            {validated && !formData.hp_dibeli.trim() && (
              <p className="text-[11px] text-red-600 font-light">HP target wajib diisi.</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-5 rounded-xl bg-red-900 hover:bg-red-950 text-white font-medium text-sm transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-xs"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Mengirim Data...</span>
              </>
            ) : (
              <>
                <span>Kirim Data</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center font-light pt-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Data Anda tersimpan dengan aman</span>
        </div>
      </form>
    </div>
  );
};
