import { useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const Challenge = () => {

  const num1 = 10
  const num2 = 20

  const [result, setResult] = useState(null)

  const handleSum = () => {
    setResult(num1 + num2)
  }

  return (

    <Card>

      <CardContent>

        <Typography variant='h5'>
          Desafio 1
        </Typography>

        <Typography>
          Primeiro número: {num1}
        </Typography>

        <Typography>
          Segundo número: {num2}
        </Typography>

        <Button
          variant='contained'
          sx={{marginTop:2}}
          onClick={handleSum}
        >
          Somar números
        </Button>

        {result !== null && (
          <Typography sx={{marginTop:2}}>
            Resultado: {result}
          </Typography>
        )}

      </CardContent>

    </Card>

  )

}

export default Challenge