import { toast } from "react-toastify"

export const successToast =(message)=> {
    toast.success(message,{
        position:"top-right",
        autoClose:3000,
        hideProgressBar:false,
        color:"green",
    })
}
export const errorToast =(message)=> {
    toast.error(message,{
        position:"top-right",
        autoClose:3000,
        hideProgressBar:false,
        color:"red",
    })
}
export const infoToast =(message) =>{
    toast.info(message,{
        position:"top-right",
        autoClose:3000,
        hideProgressBar:false,
        color:"blue",
    })
} 
export const warningToast =(message) =>{
    toast.warning(message,{
        position:"top-right",
        autoClose:3000,
        hideProgressBar:false,
        color:"orange",
    })
}
