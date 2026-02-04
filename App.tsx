import React, { useState, useEffect } from 'react';
import { STEPS, FAQ_ITEMS } from './constants';
import { AppState, StepData } from './types';

// Icons
const KeyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const Confetti = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        className="absolute animate-bounce"
        style={{
          left: `${Math.random() * 100}%`,
          top: `-20px`,
          animationDuration: `${2 + Math.random() * 3}s`,
          animationDelay: `${Math.random()}s`,
        }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{
            backgroundColor: ['#4285F4', '#DB4437', '#F4B400', '#0F9D58'][Math.floor(Math.random() * 4)]
          }}
        />
      </div>
    ))}
  </div>
);

const FAQDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="max-w-3xl mx-auto mb-8 w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-blue-50 shadow-sm hover:border-blue-200 transition-all group"
      >
        <div className="flex items-center">
          <div className="bg-blue-100 text-blue-600 rounded-lg p-2 mr-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="font-bold text-gray-700 tracking-tight">Common Questions & Help</span>
        </div>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      {isOpen && (
        <div className="mt-3 bg-white rounded-2xl border border-gray-100 shadow-xl p-8 space-y-8 animate-in fade-in slide-in-from-top-4 duration-300">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={idx} className="group">
              <h4 className="font-extrabold text-gray-900 mb-3 flex items-start text-lg">
                <span className="text-blue-500 mr-3 mt-1 text-sm font-black">Q:</span>
                {item.question}
              </h4>
              <p className="text-gray-600 leading-relaxed pl-7 border-l-4 border-blue-50 group-hover:border-blue-200 transition-colors">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Components
const WarningBox = () => (
  <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg my-6 shadow-sm">
    <div className="flex items-start">
      <WarningIcon />
      <div className="ml-3">
        <h3 className="text-sm font-bold text-orange-800 uppercase tracking-wide">Security First: Keep it Secret!</h3>
        <p className="text-orange-700 mt-1 text-sm leading-relaxed">
          Your API key is like a password. <strong>Never share it</strong> in screenshots or public places. Anyone with this key can use your account!
        </p>
      </div>
    </div>
  </div>
);

const ProgressBar = ({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) => {
  const progress = (currentStep / totalSteps) * 100;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
      <div
        className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      ></div>
      <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
        <span>Start</span>
        <span>Finish</span>
      </div>
    </div>
  );
};

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.INTRO);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = STEPS[currentStepIndex];
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      setAppState(AppState.SUCCESS);
    } else {
      setCurrentStepIndex((prev) => prev + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
    } else {
      setAppState(AppState.INTRO);
    }
  };

  const renderIntro = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-center max-w-2xl mx-auto">
      <FAQDropdown />
      <div className="bg-blue-50 p-6 rounded-full mb-8 animate-pulse">
        <KeyIcon />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Get Your Digital VIP Pass
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        To use apps which require you to bring your own api key (BYOK), we need to put some "fuel" in the tank.
        In technical terms, it's called an <strong>API Key</strong>, but think of it as a
        <strong> VIP Pass</strong> that tells Google you are allowed to use their super-smart computer.
      </p>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 mb-8 w-full text-left">
        <h3 className="font-semibold text-gray-800 mb-2">3 Easy Steps:</h3>
        <ul className="space-y-3">
          <li className="flex items-center text-gray-600">
            <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3">1</span>
            Log into Google AI Studio
          </li>
          <li className="flex items-center text-gray-600">
            <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3">2</span>
            Find your API key in the Dashboard
          </li>
          <li className="flex items-center text-gray-600">
            <span className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3">3</span>
            Copy the key and you're done!
          </li>
        </ul>
      </div>

      <button
        onClick={() => setAppState(AppState.WIZARD)}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-xl shadow-lg transform transition hover:scale-105 duration-200 text-lg"
      >
        Start the Guide
      </button>
    </div>
  );

  const renderWizard = () => (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <FAQDropdown />
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Step {currentStep.id} of {STEPS.length}</h2>
          <ProgressBar currentStep={currentStep.id} totalSteps={STEPS.length} />
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 text-blue-600">
              {currentStep.title}
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {currentStep.description}
            </p>

            {/* Action Button (if step has one) */}
            {currentStep.buttonLabel && (
              <div className="mb-8">
                <button
                  onClick={currentStep.buttonAction}
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
                >
                  {currentStep.buttonLabel}
                  <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  </svg>
                </button>
              </div>
            )}

            {/* Visual Element */}
            {currentStep.image ? (
              <div className="mb-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100 group">
                <img
                  src={currentStep.image}
                  alt={currentStep.title}
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            ) : (
              <div className="w-full h-64 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 mb-8 hover:bg-slate-50 transition-colors cursor-default">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-medium text-sm text-center px-4">{currentStep.placeholderLabel}</span>
              </div>
            )}

            {/* Warning Box only on Step 3 (Copying Key) */}
            {currentStep.id === 3 && <WarningBox />}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-100">
              <button
                onClick={handleBack}
                className="text-gray-500 hover:text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>

              <button
                onClick={handleNext}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transform active:scale-95 transition-all flex items-center"
              >
                {isLastStep ? "I have the code!" : "I did it, Next Step"}
                {!isLastStep && (
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Checklist Sidebar (Desktop) or Bottom (Mobile) */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-4">Your Progress</h3>
          <div className="space-y-3">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`flex items-center p-3 rounded-lg transition-colors ${step.id === currentStep.id
                  ? 'bg-blue-50 border border-blue-100'
                  : step.id < currentStep.id
                    ? 'bg-green-50 border border-green-100'
                    : 'bg-transparent opacity-50'
                  }`}
              >
                <div className={`
                  flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-3
                  ${step.id < currentStep.id ? 'bg-green-500' : step.id === currentStep.id ? 'bg-blue-600' : 'bg-gray-200'}
                `}>
                  {step.id < currentStep.id ? (
                    <CheckIcon />
                  ) : (
                    <span className={`font-bold text-sm ${step.id === currentStep.id ? 'text-white' : 'text-gray-500'}`}>
                      {step.id}
                    </span>
                  )}
                </div>
                <span className={`font-medium ${step.id === currentStep.id ? 'text-blue-900' : 'text-gray-700'}`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSuccess = () => (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <Confetti />

      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-lg w-full relative z-10">
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          You are ready to go!
        </h2>

        <p className="text-gray-600 mb-8 text-lg">
          You have successfully obtained your "VIP Pass". You can now paste that code into any application that requires you to Bring Your Own API key.
        </p>

        <button
          onClick={() => {
            setAppState(AppState.INTRO);
            setCurrentStepIndex(0);
          }}
          className="text-green-700 font-semibold hover:text-green-800 underline decoration-2 underline-offset-4"
        >
          Start Over
        </button>
      </div>
    </div>
  );

  return (
    <div className="font-sans text-gray-900">
      {appState === AppState.INTRO && renderIntro()}
      {appState === AppState.WIZARD && renderWizard()}
      {appState === AppState.SUCCESS && renderSuccess()}

      {/* FAQ Section REMOVED FROM BOTTOM */}
    </div>
  );
}
