import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { ko } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

function Calendar({ className, classNames, showOutsideDays = false, ...props }) {
  return (
    <DayPicker
      locale={ko}
      showOutsideDays={showOutsideDays}
      className={cn('p-2', className)}
      classNames={{
        months: 'flex flex-col',
        month: 'w-full',
        // 달 이름은 가운데, 이전/다음 화살표는 양끝에 은은하게
        caption: 'relative mx-10 mb-1 flex h-9 items-center justify-center',
        caption_label: 'text-sm font-medium',
        nav: 'absolute -mx-10 flex w-[calc(100%+5rem)] justify-between',
        nav_button: cn(buttonVariants({ variant: 'ghost' }), 'h-9 w-9 bg-transparent p-0 text-muted-foreground/80 hover:text-foreground'),
        nav_button_previous: 'absolute left-0',
        nav_button_next: 'absolute right-0',
        table: 'w-full border-collapse',
        head_row: 'flex',
        head_cell: 'h-9 w-9 p-0 text-xs font-medium text-muted-foreground/80 leading-9',
        row: 'flex w-full',
        cell: 'relative h-9 w-9 p-0 text-center text-sm',
        // 날짜 칸은 둥근 사각형(rounded-lg), 오늘은 숫자 아래 작은 점
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'relative h-9 w-9 rounded-lg p-0 text-sm font-normal text-foreground hover:bg-accent aria-selected:opacity-100'
        ),
        day_selected: 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground aria-selected:after:bg-background',
        day_today: "after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:h-[3px] after:w-[3px] after:-translate-x-1/2 after:rounded-full after:bg-primary after:content-['']",
        day_outside: 'text-foreground/30',
        // 선택할 수 없는 날짜는 회색 글씨
        day_disabled: 'text-[#c4c4c4] opacity-100 hover:bg-transparent hover:text-[#c4c4c4]',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        IconLeft: () => <ChevronLeft className="h-4 w-4" />,
        IconRight: () => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }
