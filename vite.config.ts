import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins:[react()],
  server:{host:'127.0.0.1',fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/.clinic/**','**/server/**','**/.qa/**']},proxy:{'/api':'http://127.0.0.1:4371'}},
  build:{rolldownOptions:{output:{entryFileNames:'[name].js'}}},
})
