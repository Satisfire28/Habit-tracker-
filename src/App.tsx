

import './App.css'
import { Box ,Container, Typography } from '@mui/material'
import AddHabitForm from './components/add-habit-form'
import HabitList from './components/habit-list'
import useHabitStore from './store/store'
import { useEffect } from 'react'

function App() {
  const {fetchHabits} = useHabitStore();
  useEffect(() => {
    fetchHabits();
  }, [fetchHabits])



  return (

    <Container>
      <Box>
        <Typography variant='h2' component='h1' gutterBottom align='center'>
          My Habit Tracker
        </Typography>
        {/* form */}
        <AddHabitForm/>
        <HabitList/>


      </Box>


    </Container>
  )
}

export default App
