import React from 'react';
import {useForm} from "react-hook-form";
import FormInput from "../../components/FormInput.jsx";
import './NewBlogPost.css'

function NewBlogPost() {
    function handleFormSubmit(data) {
        console.log(data);
    }

    const {register, handleSubmit, formState: {errors}} = useForm()
    return (
        <>
            <main className="outer-container">
            <div className="inner-container">
                <h1>Post Toevoegen</h1>
                <form className="form-styling" onSubmit={handleSubmit(handleFormSubmit)}>
                    <FormInput
                        type="text"
                        labelField="title-field"
                        userInterfaceName="titel"
                        register={register}
                        registerField="title"
                        error={errors.title}
                    />

                    <FormInput
                        type="text"
                        labelField="subtitle-field"
                        userInterfaceName="sub titel"
                        register={register}
                        registerField="subTitle"
                        error={errors.subTitle}
                    />

                    <FormInput
                        type="text"
                        labelField="fullname-field"
                        userInterfaceName="voor en achternaam"
                        register={register}
                        registerField="fullName"
                        error={errors.fullName}
                    />

                    <FormInput
                        type="textarea"
                        labelField="blogpost-field"
                        userInterfaceName="blogpost"
                        register={register}
                        registerField="blogpost"
                        error={errors.blogpost}
                        rules={{
                            minLength: {
                                value: 300,
                                message: "Uw bericht is te kort, deze moet minimaal 300 tekens zijn."
                            },
                            maxLength: {
                                value: 2000,
                                message: "Uw bericht is te lang, gebruik maximaal 2000 tekens."
                            },
                            required: {
                                value: true,
                                message: "dit veld is verplicht"
                            }
                        }}
                    />
                    <button type="submit">toevoegen</button>
                </form>
            </div>
            </main>
        </>
    )
}

export default NewBlogPost