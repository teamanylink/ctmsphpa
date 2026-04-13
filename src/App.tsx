import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Check, User, Users, CreditCard, Wallet } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { RadioCard } from './components/ui/RadioCard';
import { Textarea } from './components/ui/Textarea';
import { cn } from './lib/utils';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: 'player' | 'guest' | '';
  paymentStatus: 'covered' | 'self-pay' | '';
  departureCity: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  guests: string;
  notes: string;
};

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  role: '',
  paymentStatus: '',
  departureCity: '',
  destination: '',
  departureDate: '',
  returnDate: '',
  guests: '1',
  notes: '',
};

export default function App() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const updateForm = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 5));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 2:
        return formData.role && formData.paymentStatus;
      case 3:
        return formData.departureCity && formData.destination && formData.departureDate;
      default:
        return true;
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="flex flex-col items-start justify-center h-full max-w-md mx-auto">
            <div className="mb-8">
              <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-2">PHPA x CTMS</h2>
              <h1 className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight leading-tight">
                Premium Travel <br /> Booking Portal
              </h1>
              <p className="mt-4 text-gray-500 leading-relaxed">
                Agent-assisted travel coordination for players and guests. Fast, secure, and tailored to your needs.
              </p>
            </div>
            <Button onClick={nextStep} className="w-full sm:w-auto group">
              Start Request
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        );
      case 1:
        return (
          <div className="flex flex-col justify-center h-full max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900">Contact Details</h2>
              <p className="text-gray-500 mt-2">Let's start with your basic information.</p>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e) => updateForm('firstName', e.target.value)}
                />
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e) => updateForm('lastName', e.target.value)}
                />
              </div>
              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => updateForm('email', e.target.value)}
              />
              <Input
                label="Phone Number"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => updateForm('phone', e.target.value)}
              />
            </div>
            <div className="mt-8 flex justify-between items-center">
              <button onClick={prevStep} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </button>
              <Button onClick={nextStep} disabled={!isStepValid()}>
                Continue
              </Button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="flex flex-col justify-center h-full max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900">Role & Billing</h2>
              <p className="text-gray-500 mt-2">Please specify your role and payment status.</p>
            </div>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest ml-1">I am traveling as a</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <RadioCard
                    label="Player"
                    name="role"
                    icon={<User className="h-5 w-5" />}
                    checked={formData.role === 'player'}
                    onChange={() => updateForm('role', 'player')}
                  />
                  <RadioCard
                    label="Guest"
                    name="role"
                    icon={<Users className="h-5 w-5" />}
                    checked={formData.role === 'guest'}
                    onChange={() => updateForm('role', 'guest')}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest ml-1">Billing Status</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <RadioCard
                    label="Covered"
                    description="Billed to team"
                    name="paymentStatus"
                    icon={<CreditCard className="h-5 w-5" />}
                    checked={formData.paymentStatus === 'covered'}
                    onChange={() => updateForm('paymentStatus', 'covered')}
                  />
                  <RadioCard
                    label="Self-Pay"
                    description="Personal card"
                    name="paymentStatus"
                    icon={<Wallet className="h-5 w-5" />}
                    checked={formData.paymentStatus === 'self-pay'}
                    onChange={() => updateForm('paymentStatus', 'self-pay')}
                  />
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-between items-center">
              <button onClick={prevStep} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </button>
              <Button onClick={nextStep} disabled={!isStepValid()}>
                Continue
              </Button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="flex flex-col justify-center h-full max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900">Travel Details</h2>
              <p className="text-gray-500 mt-2">Where and when are you traveling?</p>
            </div>
            <div className="space-y-4">
              <Input
                label="Departure City / Airport"
                placeholder="e.g. Toronto (YYZ)"
                value={formData.departureCity}
                onChange={(e) => updateForm('departureCity', e.target.value)}
              />
              <Input
                label="Destination City / Airport"
                placeholder="e.g. New York (JFK)"
                value={formData.destination}
                onChange={(e) => updateForm('destination', e.target.value)}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Departure Date"
                  type="date"
                  value={formData.departureDate}
                  onChange={(e) => updateForm('departureDate', e.target.value)}
                />
                <Input
                  label="Return Date (Optional)"
                  type="date"
                  value={formData.returnDate}
                  onChange={(e) => updateForm('returnDate', e.target.value)}
                />
              </div>
              <Input
                label="Number of Guests"
                type="number"
                min="1"
                value={formData.guests}
                onChange={(e) => updateForm('guests', e.target.value)}
              />
            </div>
            <div className="mt-8 flex justify-between items-center">
              <button onClick={prevStep} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </button>
              <Button onClick={nextStep} disabled={!isStepValid()}>
                Continue
              </Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col justify-center h-full max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-gray-900">Preferences & Notes</h2>
              <p className="text-gray-500 mt-2">Any specific requests for our agents?</p>
            </div>
            <div className="space-y-4">
              <Textarea
                label="Additional Notes"
                placeholder="Seating preferences, frequent flyer numbers, special requirements..."
                value={formData.notes}
                onChange={(e) => updateForm('notes', e.target.value)}
              />
            </div>
            <div className="mt-8 flex justify-between items-center">
              <button onClick={prevStep} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </button>
              <Button onClick={nextStep}>
                Submit Request
              </Button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto text-center">
            <div className="h-16 w-16 bg-black rounded-full flex items-center justify-center mb-6 pill-button-inner-shadow">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-medium text-gray-900 mb-4">Request Received</h2>
            <p className="text-gray-500 mb-8">
              Thank you, {formData.firstName}. Your travel request has been routed to our agents. We will contact you shortly with itinerary options.
            </p>
            <Button onClick={() => { setStep(0); setFormData(initialFormData); }} variant="outline">
              Start New Request
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="relative flex h-screen w-full bg-white overflow-hidden font-sans">
      {/* Left Panel - Image */}
      <div className="hidden lg:block absolute inset-y-0 left-0 w-[55%] z-0">
        <div className="absolute inset-0 bg-black/10 z-10" />
        <img
          src="https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=2000&auto=format&fit=crop"
          alt="Hockey action shot"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-12 left-12 z-20 text-white">
          <p className="text-sm font-medium tracking-widest uppercase mb-2 opacity-80">Official Partner</p>
          <p className="text-2xl font-medium">Professional Hockey<br/>Players Association</p>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div 
        className={cn(
          "h-full relative flex flex-col bg-white z-10 ml-auto overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          step === 0 
            ? "w-full lg:w-1/2 lg:rounded-l-[2.5rem] lg:shadow-[-4px_0_24px_rgba(0,0,0,0.02)]" 
            : "w-full rounded-none shadow-none"
        )}
      >
        {/* Progress Bar */}
        {step > 0 && step < 5 && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
            <motion.div
              className="h-full bg-black"
              initial={{ width: `${((step - 1) / 4) * 100}%` }}
              animate={{ width: `${(step / 4) * 100}%` }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-12 md:px-16 flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex-1 flex flex-col"
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
