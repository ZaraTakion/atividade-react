import { useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const Counter = () => {

  const [count, setCount] = useState(0)

  const increaseCounter = () => {
    setCount(count + 1)
  }

  return (

    <Card>

      <CardContent>

        <Typography variant='h5'>
          Desafio 2 - Contador
        </Typography>

        <Typography>
          Valor: {count}
        </Typography>

        <Button
          variant='contained'
          sx={{marginTop:2}}
          onClick={increaseCounter}
        >
          Aumentar
        </Button>

      </CardContent>

    </Card>

  )

}

export default Counter