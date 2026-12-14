import React from 'react';
import './FormInput.css'

function FormInput({register, registerField, labelField, userInterfaceName, rules, type, error}){
    return(
        <label htmlFor={labelField}>
            {userInterfaceName}

            {type === "textarea" ? (
                <textarea
                    id={labelField}
                    cols="30"
                    rows="10"
                    {...register(registerField, rules)}>
                </textarea>
            ) : (
            <input className='input-style'
                type={type}
                   id={labelField}
                   {...register(registerField, {
                       required: {
                           value: true,
                           message: "dit veld is verplicht"
                       }
                   })}
            />)}
            {error && <p className="error-message">{error.message}</p>}
        </label>
    )
}

export default FormInput
