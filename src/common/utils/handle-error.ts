import { Dispatch } from 'redux'
import { isAxiosError } from 'axios'
import { setAppError } from '../../app/app-reducer'

export const handleError = (error: string | null | Error, dispatch: Dispatch) => {
  let errorMessage: string
  if (isAxiosError<ServerError>(error)) {
    errorMessage = error.response ? error.response.data.errorMessages[0].message : error.message
  } else {
    errorMessage = (error as Error).message
  }
  console.log(errorMessage)
  dispatch(setAppError(errorMessage))
}

type ServerError = {
  errorMessages: Array<{ field: string; message: string }>
}
