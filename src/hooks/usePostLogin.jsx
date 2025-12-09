import {useState} from 'react'
import { apiUrl } from '../env.js';

export const usePostLogin = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    // const [success, setSuccess] = useState(false);
    const [response, setResponse] = useState();
    async function postLogin(id,pass){
        setLoading(true);
        setError(null);
        // setSuccess(false);
        try{
            const response = await fetch(`${apiUrl}login`,{
                method:"POST",
                headers:{
                    "content-Type":"application/json"
                },
                body: JSON.stringify({
                    "user": {
                        "id":id,
                        "pass":pass
                    }
                })
            })
            setResponse(await response.json());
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
    return {loading,error,response,postLogin};
    // return {loading,error,success,response,postLogin};

}