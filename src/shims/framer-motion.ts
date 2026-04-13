export const motion: any = new Proxy(
  {},
  {
    get: () => (_props: any) => null,
  },
)

export const animate: any = () => ({
  stop: () => undefined,
})

export const useMotionValue: any = () => ({ set: () => undefined })
export const useMotionTemplate: any = () => ''
export const useTransform: any = () => 0

