'use server'
import * as zod from "zod";
import { decodAuthTokenUser } from "../utils"
import { checkoutSchema } from './checkout.schemas';


type CheckoutData = zod.infer<typeof checkoutSchema>;

export async function ckeckOutActionVisa(productId :string ,pathUrl:string =process.env.NEXTAUTH_URL! ,formData :CheckoutData){
    const tokenUser=await decodAuthTokenUser()

    if(tokenUser){

        try {
        const res= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}?url=${pathUrl}`,{
                method :"POST",
                headers :{token : tokenUser,"Content-Type":"application/json"},
                body :JSON.stringify({shippingAddress:formData})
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


export async function ckeckOutAction(productId :string ,formData :CheckoutData){
    const tokenUser=await decodAuthTokenUser()

    if(tokenUser){

        try {
        const res= await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${productId}`,{
                method :"POST",
                headers :{token : tokenUser,"Content-Type":"application/json"},
                body :JSON.stringify({shippingAddress:formData})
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
