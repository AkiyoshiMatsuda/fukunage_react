import {useState} from 'react'
import { apiUrl } from '../env.js';

export const usePostSignup = () =>{
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    // const [success, setSuccess] = useState(false);
    const [response, setResponse] = useState();
    async function postSignup(id,pass,name,email){
        try{
            const response = await fetch(`${apiUrl}signup`,{
                method: "POST",
                headers: {
                    "content-Type":"application/json"
                },
                body: JSON.stringify({
                    "user":{
                        "id": id,
                        "pass": pass,
                        "name": name,
                        "email": email
                    }
                })
            })
            setResponse(await response.json())
        }catch(error){
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError(String(error));
            }
        }finally{
            setLoading(false);
        }
    }
    return {loading,error,response,postSignup};
}