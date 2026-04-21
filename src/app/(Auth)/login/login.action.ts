'use server';
import { cookies } from "next/headers";
import { LoginType } from "./LoginForm";

export async function LoginAction(data: LoginType) {
    try {
      const resp = await fetch(
        `https://ecommerce.routemisr.com/api/v1/auth/signin`,
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "content-type": "application/json" },
        }
      );
      const finalresp = await resp.json();
      console.log("finalrespoooo", finalresp);
      // return resp.ok; //return boolean -->true or false
        if(resp.ok){
          const cooke=await cookies()
          cooke.set('tkn',finalresp.token,{
            httpOnly:true,
            sameSite:"lax",
          })
          return true;
        }
        return false;

    } catch (error) {
      console.log(error);
    }
  }