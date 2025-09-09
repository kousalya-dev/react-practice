import { useState } from 'react'

function Hook1() {
const [state,setState] = useState(0)
    return (
        <div>
            <button onClick={()=>setState(state+1)}> Increment</button>
        </div>
    )
}

export {Hook1};