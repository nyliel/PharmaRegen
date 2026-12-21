import {renderToString} from 'react-dom/server'
import Public from './Public'
import {type Data,siteConfig} from './catalog'
export function render(path:string,data:Data){
 return renderToString(<Public path={path} data={data} layout={siteConfig}/>)
}
