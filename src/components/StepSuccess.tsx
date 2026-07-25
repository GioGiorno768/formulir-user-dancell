import React, { useEffect } from 'react';
import type { LeadFormData } from '../types/form';
import confetti from 'canvas-confetti';
import { CheckCircle2, RotateCcw } from 'lucide-react';

interface StepSuccessProps {
  formData: LeadFormData;
  onReset: () => void;
}

export const StepSuccess: React.FC<StepSuccessProps> = ({ formData, onReset }) => {
  useEffect(() => {
    // Fire confetti celebration
    const count = 180;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <div className="w-full space-y-6 animate-slide-right max-w-md mx-auto text-center py-4">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600 shadow-xs">
        <CheckCircle2 className="w-8 h-8" />
      </div>

      <div className="space-y-1">
        <h2 className="text-2xl font-light text-slate-800 font-display">
          Terima Kasih, <span className="font-semibold text-red-900">{formData.nama}</span>
        </h2>
        <p className="text-xs text-slate-500 font-light max-w-xs mx-auto">
          Data Anda telah berhasil dikirim.
        </p>
      </div>

      {/* Summary Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left space-y-2.5 text-xs">
        <h3 className="font-medium text-slate-700 border-b border-slate-100 pb-2">
          Ringkasan Data
        </h3>
        <div className="space-y-2 font-light text-slate-600">
          <div className="flex justify-between">
            <span>Nama:</span>
            <span className="font-normal text-slate-800">{formData.nama}</span>
          </div>
          <div className="flex justify-between">
            <span>No. WhatsApp:</span>
            <span className="font-normal text-slate-800">{formData.nomor_telepon}</span>
          </div>
          <div className="flex justify-between">
            <span>Budget HP:</span>
            <span className="font-medium text-red-900">Rp {formData.budget.replace('-', ' - ')}</span>
          </div>
          <div className="flex justify-between">
            <span>HP Sekarang:</span>
            <span className="font-normal text-slate-800">{formData.hp_dipakai}</span>
          </div>
          <div className="flex justify-between">
            <span>HP Target:</span>
            <span className="font-medium text-slate-900">{formData.hp_dibeli}</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-1">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors py-2.5 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white font-normal cursor-pointer shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Isi Ulang Form</span>
        </button>
      </div>
    </div>
  );
};
