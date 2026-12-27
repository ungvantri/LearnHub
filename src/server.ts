import 'dotenv/config';
import {app} from './app'

const port: number = Number(process.env.PORT)
app.listen(port)
