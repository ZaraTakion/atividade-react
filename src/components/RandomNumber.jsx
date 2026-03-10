import { useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const RandomNumber = () => {

  const [number, setNumber] = useState(0)

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1
    setNumber(random)
  }

  return (

    <Card>

      <CardContent>

        <Typography variant='h5'>
          Desafio 5 - Número Aleatório
        </Typography>

        <Typography>
          Número atual: {number}
        </Typography>

        <Button
          variant='contained'
          sx={{marginTop:2}}
          onClick={generateNumber}
        >
          Gerar número
        </Button>

      </CardContent>

    </Card>

  )

}

export default RandomNumber