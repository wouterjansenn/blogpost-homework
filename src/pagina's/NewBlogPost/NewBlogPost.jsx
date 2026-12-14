import React, {useState} from 'react';
import {useForm} from "react-hook-form";
import FormInput from "../../components/FormInput.jsx";
import './NewBlogPost.css'
import axios from "axios";
import {Link} from "react-router-dom";

function NewBlogPost() {
    const [succes, setSucces] = useState("")
    const [getError, toggleGetErrors] = useState(false)
    const [loading, toggleLoading] = useState(false)

    function handleFormSubmit(data) {
        async function postNewBlog() {
            toggleGetErrors(false)
            toggleLoading(true)
            try {
                const response = await axios.post(
                    'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts',
                    {
                        title: data.title,
                        subtitle: data.subTitle,
                        content: data.blogpost,
                        created: new Date().toISOString(),
                        author: data.fullName,
                        readTime: 0,
                        comments: 0,
                        shares: 0
                    },
                    {
                        headers: {
                            'novi-education-project-id': 'a727ed3a-306b-4829-b66d-b5231a75ef79'
                        }
                    }
                );
                setSucces(response.data)
                console.log(response.data);

            } catch (e) {
                toggleGetErrors(true)
                toggleLoading(false)
                console.error(e);
            } finally {
                toggleLoading(false)
            }
        }

        postNewBlog();
    }


    const {register, handleSubmit, formState: {errors}} = useForm()
    return (
        <>
            <main className="outer-container homepage-background-color">
                <div className="inner-container">
                    <h1>Post Toevoegen</h1>
                    {succes ?
                        <p>het is gelukt, <Link to={`/blogpost/${succes.id}`}>klik hier</Link> om je post te lezen.
                        </p> :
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
                        </form>}
                    {getError && <p className="error-message">er is iets misgegaan, probeer het later opnieuw.</p>}
                    {loading && <p className="error-message">de gegevens worden opgehaald.</p>}
                </div>
            </main>
        </>
    )
}

export default NewBlogPost