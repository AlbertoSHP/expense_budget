import { type PropsWithChildren } from 'react'

const ErrorMessage = ({ children }: PropsWithChildren) => {
  return (
    <p className="bg-red-600 p-2 font-bold text-center text-white text-sm">
      {children}
    </p>
  )
}

export default ErrorMessage
