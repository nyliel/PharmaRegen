import React from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/dm-sans'
import '../src/brand/fonts.css'
import '../src/styles.css'
import Studio from '../src/brand/Studio'
import {applyBrand} from '../src/brand'
applyBrand()
createRoot(document.getElementById('app')!).render(<Studio/>)
