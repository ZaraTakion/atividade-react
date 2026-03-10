import './App.css'

import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

import Challenge from './components/Challenge'
import Counter from './components/Counter'
import ShowMessage from './components/ShowMessage'
import Greeting from './components/Greeting'
import RandomNumber from './components/RandomNumber'

function App() {

  return (
    <Container maxWidth='md'>

      <Typography variant='h3' align='center' sx={{marginTop:4, marginBottom:4}}>
        Desafios React
      </Typography>

      <Grid container spacing={3}>

        <Grid item xs={12}>
          <Challenge />
        </Grid>

        <Grid item xs={12}>
          <Counter />
        </Grid>

        <Grid item xs={12}>
          <ShowMessage />
        </Grid>

        <Grid item xs={12}>
          <Greeting name='Maria' />
        </Grid>

        <Grid item xs={12}>
          <Greeting name='João' />
        </Grid>

        <Grid item xs={12}>
          <Greeting name='Ana' />
        </Grid>

        <Grid item xs={12}>
          <RandomNumber />
        </Grid>

      </Grid>

    </Container>
  )

}

export default App