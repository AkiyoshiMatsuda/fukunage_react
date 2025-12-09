import {useState} from 'react'
import { getCookie } from '../function/getCookkie.jsx';
import { apiUrl } from '../env.js';

export const usePostDevice = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [response, setResponse] = useState();
    async function postDevice(id,name,explanation){
        const token = getCookie("Token")
        setLoading(true);
        setError(null);
        setSuccess(false);
        try{
            const response = await fetch(`${apiUrl}device`,{
                method: "POST",
                headers: {
                    "content-Type":"application/json"
                    // token書くとこ
                },
                body: JSON.stringify({
                    "token":token,
                    "device":{
                        "id":id,
                        "name":name,
                        "explanation":explanation,
                        "product_id":"T_NS_0"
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
            console.error("デバイス登録時エラー：",error)
        }finally{
            setLoading(false);
        }
    }
    return {loading,error,success,response,postDevice}
}