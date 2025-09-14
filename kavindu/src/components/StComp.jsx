import { useState } from "react";

function StComp(){

    const [value, setValue] = useState(0);

    return (
        <div>
            <h1>Value: {value} </h1>
            <div>
                <button onClick={()=> setValue(value+1)}>Increment</button>
            </div>
            <div>
                <button onClick={()=> setValue(value-1)}>Decrement</button>
            </div>
        </div>
    )
}
export default StComp;