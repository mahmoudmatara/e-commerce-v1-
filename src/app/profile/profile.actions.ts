'use server'
import { decodAuthTokenUser } from "../utils";
import { Address } from "./page";


export async function displayUserAdresses() {

    const userToken = await decodAuthTokenUser()
    // console.log("userTokennn",userToken);
    
    if(userToken){
    
            try {
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`,{
                    method :"GET",
                    headers :{token : userToken,"Content-Type":"application/json"},
                })
                const data =await res.json()
                console.log("dataaaa",data);
                return data
            } catch (error) {
                console.log('errorrrrr',error);
                return { status: "error", error };
            }
    }
    else{
        return { status: "unauthorized", message: "Session ended..." };}
    }
    

export async function addAdressCart(addressData :Address) {


    const userToken = await decodAuthTokenUser()
    // console.log("userTokennn",userToken);
    
    if(userToken){
    
            try {
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`,{
                    method :"POST",
                    headers :{token : userToken,"Content-Type":"application/json"},
                    body :JSON.stringify(addressData)
                })
                const finalRespo =await res.json()
                console.log("finalRespoooo",finalRespo);
                return finalRespo
            } catch (error) {
                console.log('errorrrrr',error);
                return { status: "error", error };
            }
    }
    else{
        return { status: "unauthorized", message: "Session ended, Pls Login Again" };}
    }


export async function deleteAdressCart(id :string) {


        const userToken = await decodAuthTokenUser()
        // console.log("userTokennn",userToken);
        
        if(userToken){
        
                try {
                const res= await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`,{
                        method :"DELETE",
                        headers :{token : userToken,"Content-Type":"application/json"},
                    })
                    const data =await res.json()
                    console.log("dataaaa",data);
                    return data
                } catch (error) {
                    console.log('errorrrrr',error);
                    return { status: "error", error };
                }
        }
        else{
            return { status: "unauthorized", message: "pls try agin" };}
        }


export async function updateProfileAction(profileData: {name: string; email: string; phone: string}) {

    const userToken = await decodAuthTokenUser()

    if(userToken){

            try {
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/users/updateMe/`,{
                    method :"PUT",
                    headers :{token : userToken,"Content-Type":"application/json"},
                    body :JSON.stringify(profileData)
                })
                const data =await res.json()
                console.log("updateMeeee",data);
                return data
            } catch (error) {
                console.log('errorrrrr',error);
                return { status: "error", error };
            }
    }
    else{
        return { status: "unauthorized", message: "Session ended, Pls Login Again" };}
    }