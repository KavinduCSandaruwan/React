import { useEffect, useState } from "react";

function EffectComp(){
    const [value, setValue] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(()=>{
        document.title = '$(value)';
    });

    useEffect(() =>{
        setTimeout(()=>{
            setCount(count + 1);
        },500);
    });

 return (
        <div>
            <h1>Value: {value} </h1>
            <div>
                <button onClick={()=> setValue(value)}>Increment</button>
            </div>
        </div>
    )
}
export default EffectComp;