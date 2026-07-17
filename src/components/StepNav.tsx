import { CheckIcon, FilmIcon, FlaskIcon, RadarIcon, ShieldIcon } from './Icons'

interface StepNavProps {
  activeStep: number
  completedSteps: Set<number>
  onStepChange: (step: number) => void
}

const steps = [
  { title: '洞察雷达', subtitle: '找到成分机会', icon: RadarIcon },
  { title: '配方实验室', subtitle: '生成与虚拟初筛', icon: FlaskIcon },
  { title: '合规校验', subtitle: '守住专业边界', icon: ShieldIcon },
  { title: '内容工厂', subtitle: '分钟级量产', icon: FilmIcon },
]

export default function StepNav({ activeStep, completedSteps, onStepChange }: StepNavProps) {
  return (
    <nav className="rounded-[26px] border border-white/80 bg-white/80 p-2 shadow-card backdrop-blur-xl" aria-label="产品孵化流程">
      <div className="grid grid-cols-4 gap-2">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const Icon = step.icon
          const active = activeStep === stepNumber
          const completed = completedSteps.has(stepNumber)
          return (
            <button
              type="button"
              key={step.title}
              onClick={() => onStepChange(stepNumber)}
              className={`step-nav-item group ${active ? 'step-nav-active' : ''}`}
              aria-current={active ? 'step' : undefined}
            >
              <span className={`step-icon ${active ? 'step-icon-active' : completed ? 'step-icon-complete' : ''}`}>
                {completed && !active ? <CheckIcon className="h-4 w-4" /> : <Icon className="h-5 w-5" />}
              </span>
              <span className="min-w-0 text-left">
                <span className="mb-0.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">
                  0{stepNumber}
                  {completed && <span className="hidden rounded-full bg-sage-100 px-1.5 py-0.5 text-[9px] tracking-normal text-sage-700 xl:inline">已完成</span>}
                </span>
                <span className={`block text-sm font-bold ${active ? 'text-sage-700' : 'text-ink'}`}>{step.title}</span>
                <span className="mt-0.5 hidden text-xs text-stone-400 xl:block">{step.subtitle}</span>
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
