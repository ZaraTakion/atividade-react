import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

const Greeting = ({ name }) => {

  return (

    <Card>

      <CardContent>

        <Typography variant='h5'>
          Desafio 4 - Saudação
        </Typography>

        <Typography>
          Olá, {name}!
        </Typography>

      </CardContent>

    </Card>

  )

}

export default Greeting