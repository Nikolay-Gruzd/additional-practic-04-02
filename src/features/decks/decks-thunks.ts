import { Dispatch } from 'redux'
import { decksAPI, UpdateDeckParams } from './decks-api.ts'
import { addDeckAC, deleteDeckAC, setDecksAC, updateDeckAC } from './decks-reducer.ts'
import { handleError } from '../../common/utils/handle-error'
import { setAppStatus } from '../../app/app-reducer'

export const fetchDecksTC = () => async (dispatch: Dispatch) => {
  dispatch(setAppStatus('loading'))
  return decksAPI.fetchDecks().then((res) => {
    dispatch(setDecksAC(res.data.items))
    dispatch(setAppStatus('succeeded'))
  })
}

export const addDeckTC = (name: string) => async (dispatch: Dispatch) => {
  dispatch(setAppStatus('loading'))
  return decksAPI.addDeck(name).then((res) => {
    dispatch(addDeckAC(res.data))
    dispatch(setAppStatus('succeeded'))
  })
}

export const deleteDeckTC = (id: string) => async (dispatch: Dispatch) => {
  dispatch(setAppStatus('loading'))
  return decksAPI.deleteDeck(id).then((res) => {
    dispatch(deleteDeckAC(res.data.id))
    dispatch(setAppStatus('succeeded'))
  })
}

export const updateDeckTC = (params: UpdateDeckParams) => async (dispatch: Dispatch) => {
  try {
    dispatch(setAppStatus('loading'))
    const res = await decksAPI.updateDeck(params)
    dispatch(updateDeckAC(res.data))
    dispatch(setAppStatus('succeeded'))
  } catch (error) {
    dispatch(setAppStatus('failed'))
    handleError(error, dispatch)
  }
}