import { Toaster as Sonner } from 'sonner'

// 화면 아래쪽 가운데에 표시되는 토스트
const Toaster = (props) => (
  <Sonner
    position="bottom-center"
    offset={40}
    toastOptions={{
      classNames: {
        toast: '!rounded-[22px] !border-0 !bg-primary !text-primary-foreground !px-7 !py-3 !text-[13px] !justify-center !shadow-lg',
      },
    }}
    {...props}
  />
)

export { Toaster }
