import { useEffect, useState } from "react";
import { getData } from "../services/fetchapi";

export default function Product(){
    const [product,productList]=useState([])
    const [text,setText]=useState('')
    const [tempList,setTempList]=useState([])
    const [debounceSearch,setDebounceSearch]=useState("")
    const [status,setStatus]=useState('')
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setDebounceSearch(text)
        },1000)
        return()=>{clearTimeout(timer)
            setStatus('')
        }
    },[text])
    
    useEffect(()=>{
        if(debounceSearch)
        {  
            search()
        }
        else{
            setStatus('')
            
        }
    },[debounceSearch])
    const fetchProducts=async()=>{
var res=await getData('https://fakestoreapi.com/products')
productList(res)
setTempList(res)
        
    }
   const  showProducts=()=>{
    return product?.map((item)=>{

        return(<div style={ { width:200,height:'auto', flexDirection:'column',border:'1px solid grey',display:'flex',padding:5,margin:5}}>
            
            <div>{item?.title}</div>
            <div><img src={`${item?.image}`}  style={{width:70,height:70}}/></div>
             <div>{item?.price}</div>
              <div style={{width:150,overflow:'hidden',whiteSpace:'nowrap',textOverflow:'ellipsis'}}>{item?.description}</div>
               <div>{item?.price}</div>
               
           <div>{item?.rating?.rate}</div>
    
        </div>)
    })
   }
    useEffect(()=>{
       fetchProducts()
    },[])
    const search=()=>{
         var res=tempList?.filter((item)=>{
        return item?.title.toLowerCase().includes(text.toLowerCase())
      })  
     productList(res)
    }
    const handleSearch=(e)=>{
     setText(e.target.value)

    }
 return(<div>
    <div><input type="text" placeholder="Search Products...." onKeyUp={(e)=>handleSearch(e)}/></div>
    <div>{status}</div>
    <div style={{display:'flex',flexWrap:'wrap'}}>
        {showProducts()}
         </div>
 </div>)
}