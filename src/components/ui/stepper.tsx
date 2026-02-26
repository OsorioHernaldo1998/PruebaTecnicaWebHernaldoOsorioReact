import React from 'react'

interface StepperProps {
    steps: string[]
    currentStep: number
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
    const totalSteps = steps.length

    const progressPercent =
        totalSteps > 1 ? ((currentStep - 1) / (totalSteps - 1)) * 95 : 0

    return (
        <nav aria-label="Progreso de pasos" className="my-6 relative">
            <ol className="relative flex justify-between">
                <div className="absolute mt-4 left-8 right-8 h-1 bg-gray-300 rounded -translate-y-1/2 z-0" />

                <div
                    className="absolute mt-4 left-8 h-1 bg-green-600 rounded -translate-y-1/2 z-0 transition-all duration-300 ease-in-out"
                    style={{ width: `${progressPercent}%` }}
                />

                {steps.map((label, index) => {
                    const stepNumber = index + 1
                    const isCompleted = stepNumber < currentStep
                    const isCurrent = stepNumber === currentStep
                    const isLast = stepNumber === totalSteps

                    return (
                        <li key={label} className="relative flex-1 flex flex-col items-center z-10">
                            <span
                                className={`flex items-center justify-center rounded-full h-8 w-8 border-2 ${isCompleted
                                    ? 'bg-green-600 border-green-600 text-white'     // completed: check green
                                    : isCurrent
                                        ? 'border-green-600 text-green-600 bg-white'     // current: green hollow circle
                                        : 'border-gray-300 text-gray-400 bg-white'       // missing: gray
                                    }`}
                            >
                                {isCompleted ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={3}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    stepNumber
                                )}
                            </span>

                            <span
                                className={`mt-2 text-xs font-semibold ${isCompleted || isCurrent ? 'text-green-600' : 'text-gray-400'
                                    }`}
                            >
                                {label}
                            </span>
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}

export default Stepper