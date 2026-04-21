'use server';
import React from 'react'
import { decodAuthTokenUser } from '../utils';

export async function addProductWishList(id :string) {

const userToken = await decodAuthTokenUser()
// console.log("userTokennn",userToken);
if(userToken){

        try {
        const res= await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
                method :"POST",
                headers :{token : userToken,"Content-Type":"application/json"},
                body :JSON.stringify({productId: id})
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


export async function displayUserWishList() {

const userToken = await decodAuthTokenUser()
// console.log("userTokennn",userToken);

if(userToken){

        try {
        const res= await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`,{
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
    return { status: "unauthorized", message: "Session ended, Pls Login Again" };}
}


export async function deleteUsertWishList(id :string) {


    const userToken = await decodAuthTokenUser()
    // console.log("userTokennn",userToken);
    
    if(userToken){
    
            try {
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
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
