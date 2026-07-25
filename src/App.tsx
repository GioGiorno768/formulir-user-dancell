import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { StepBudget } from './components/StepBudget';
import { StepForm } from './components/StepForm';
import { StepSuccess } from './components/StepSuccess';
import type { BudgetOption, LeadFormData, StepType } from './types/form';

export const App: React.FC = () => {
  const [step, setStep] = useState<StepType>(1);
  const [formData, setFormData] = useState<LeadFormData>({
    budget: '',
    nama: '',
    alamat: '',
    nomor_telepon: '',
    hp_dipakai: '',
    hp_dibeli: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Handle select budget in Step 1
  const handleSelectBudget = (budget: BudgetOption) => {
    setFormData((prev) => ({ ...prev, budget }));
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle input changes
  const handleInputChange = (field: keyof LeadFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle submit form in Step 2
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

    try {
      if (googleScriptUrl) {
        // Send data to Google Apps Script Webhook
        await fetch(googleScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify({
            budget: formData.budget,
            nama: formData.nama,
            nomor_telepon: formData.nomor_telepon,
            alamat: formData.alamat,
            hp_dipakai: formData.hp_dipakai,
            hp_dibeli: formData.hp_dibeli,
            timestamp: new Date().toLocaleString('id-ID'),
          }),
        });
      } else {
        // Simulated network delay if URL is not configured yet
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }

      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Error submitting form:', err);
      setErrorMessage('Terjadi kendala jaringan. Silakan coba beberapa saat lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset Form
  const handleReset = () => {
    setFormData({
      budget: '',
      nama: '',
      alamat: '',
      nomor_telepon: '',
      hp_dipakai: '',
      hp_dibeli: '',
    });
    setStep(1);
    setErrorMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-red-900 selection:text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
        {/* Minimal Progress Bar */}
        <div className="w-full max-w-md mx-auto mb-8">
          <div className="flex items-center justify-between text-[11px] font-light text-slate-400 mb-1.5 px-0.5">
            <span className={step >= 1 ? 'text-red-900 font-normal' : ''}>1. Pilih Budget</span>
            <span className={step >= 2 ? 'text-red-900 font-normal' : ''}>2. Data Diri</span>
            <span className={step === 3 ? 'text-emerald-700 font-normal' : ''}>3. Selesai</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                step === 3
                  ? 'bg-emerald-600 w-full'
                  : step === 2
                  ? 'bg-red-900 w-2/3'
                  : 'bg-red-900 w-1/3'
              }`}
            />
          </div>
        </div>

        {/* Content Render based on Step */}
        {step === 1 && (
          <StepBudget
            selectedBudget={formData.budget}
            onSelectBudget={handleSelectBudget}
          />
        )}

        {step === 2 && (
          <StepForm
            selectedBudget={formData.budget as BudgetOption}
            formData={formData}
            onChange={handleInputChange}
            onBack={() => setStep(1)}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            errorMessage={errorMessage}
          />
        )}

        {step === 3 && (
          <StepSuccess
            formData={formData}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-[11px] text-slate-400 font-light border-t border-slate-200/60 bg-white">
        <p>© {new Date().getFullYear()} DANCELL OFFICIAL. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default App;
