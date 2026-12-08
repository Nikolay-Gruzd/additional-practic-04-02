import { useEffect } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '../store'
import { selectError } from '../app-selectors'
import { setAppError } from '../app-reducer'

export const GlobalError = () => {
  const errorMessage = useAppSelector(selectError)
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage)
      toast.onChange(({status})=> {
        if (status === 'added') {
          dispatch(setAppError(null))
        }
      })
    }
  }, [errorMessage])

  return <ToastContainer position="top-center" theme="dark" autoClose={3000} />
}
