import { useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const ShowMessage = () => {

  const [show, setShow] = useState(false)

  const toggleMessage = () => {
    setShow(!show)
  }

  return (

    <Card>

      <CardContent>

        <Typography variant='h5'>
          Desafio 3 - Mensagem
        </Typography>

        <Button
          variant='contained'
          sx={{marginTop:2}}
          onClick={toggleMessage}
        >
          Mostrar Mensagem
        </Button>

        {show && (
          <Typography sx={{marginTop:2}}>
            Olá, esta é a mensagem secreta!
          </Typography>
        )}

      </CardContent>

    </Card>

  )

}

export default ShowMessage