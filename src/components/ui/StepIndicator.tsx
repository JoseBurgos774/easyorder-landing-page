import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
  steps: { title: string; description: string }[]
}

export default function StepIndicator({ currentStep, totalSteps, steps }: StepIndicatorProps) {
  return (
    <div className="w-full mb-8">
      {/* Progress Bar */}
      <div className="relative mb-8">
        <div className="absolute top-5 left-0 right-0 h-1 bg-white/10 rounded-full">
          <div
            className="h-full bg-gradient-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          />
        </div>

        {/* Steps */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const stepNumber = index + 1
            const isCompleted = currentStep > stepNumber
            const isCurrent = currentStep === stepNumber
            const isUpcoming = currentStep < stepNumber

            return (
              <div key={stepNumber} className="flex flex-col items-center">
                {/* Circle */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 relative z-10',
                    isCompleted && 'bg-gradient-primary text-white scale-110',
                    isCurrent && 'bg-primary-yellow text-neutral-900 scale-125 shadow-lg',
                    isUpcoming && 'bg-white/10 text-white/50 border-2 border-white/20'
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    stepNumber
                  )}
                </div>

                {/* Label */}
                <div className="mt-3 text-center">
                  <p
                    className={cn(
                      'text-xs font-semibold transition-colors',
                      isCurrent && 'text-primary-yellow',
                      (isCompleted || isUpcoming) && 'text-white/60'
                    )}
                  >
                    {step.title}
                  </p>
                  <p
                    className={cn(
                      'text-xs mt-1 transition-colors',
                      isCurrent && 'text-white/80',
                      (isCompleted || isUpcoming) && 'text-white/40'
                    )}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile Progress Text */}
      <div className="md:hidden text-center">
        <p className="text-sm text-white/60">
          Paso {currentStep} de {totalSteps}
        </p>
      </div>
    </div>
  )
}

