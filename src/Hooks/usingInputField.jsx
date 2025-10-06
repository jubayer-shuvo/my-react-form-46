import { useState } from "react";

const useInputFiled = (defaultValue) => {
    const [filedValue, SetFiledValue] = useState(defaultValue);
    const handleFiledOnChange = e => {
        SetFiledValue(e.target.value);

    }
    return [filedValue, handleFiledOnChange];
}
export default useInputFiled;