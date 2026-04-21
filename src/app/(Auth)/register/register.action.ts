'use server';
import { RegisterType } from "./RegisterForm";

export async function RegisterAction(data: RegisterType) {
    try {
      const resp = await fetch(
        `https://ecommerce.routemisr.com/api/v1/auth/signup`,
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "content-type": "application/json" },
        }
      );
      const finalresp = await resp.json();
      console.log("finalrespoooo", finalresp);
      return resp.ok; //return boolean -->true or false
    } catch (error) {
      console.log(error);
    }
  }