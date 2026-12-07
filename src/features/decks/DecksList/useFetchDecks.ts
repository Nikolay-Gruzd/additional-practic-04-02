import { useAppDispatch, useAppSelector } from '../../../app/store.ts'
import { selectDecks } from '../decks-selectors.ts'
import { useEffect, useState } from 'react'
import { fetchDecksTC } from '../decks-thunks.ts'

export const useFetchDecks = () => {
  const dispatch = useAppDispatch()
  const decks = useAppSelector(selectDecks)
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    dispatch(fetchDecksTC()).finally(() => setLoading(false))
  }, [dispatch])

  return {
    decks,
    isLoading,
  }
}
