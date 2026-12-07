import { useEffect } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { useAppSelector } from '../store'
import { selectError } from '../app-selectors'

export const GlobalError = () => {
  const errorMessage = useAppSelector(selectError)

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
    }
  }, [errorMessage])

  return <ToastContainer position="top-center" theme="dark" autoClose={3000} />
}
