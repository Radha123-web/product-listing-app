import axios from "axios"

const getData=async(url)=>{
    try{
        var response=await axios.get(`${url}`)
        var res=await response.data
        return res
    }
    catch(e){
        alert(e)
    }
}

export {getData}