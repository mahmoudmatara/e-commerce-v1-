//functions used of any place
import { decode } from 'next-auth/jwt';
import { cookies } from 'next/headers';



export async function decodAuthTokenUser() :Promise<string | null>
{
const cookie=await cookies()
// production (https) uses "__Secure-next-auth.session-token", dev (http) uses "next-auth.session-token"
const nextAuthToken=cookie.get("__Secure-next-auth.session-token")?.value ?? cookie.get("next-auth.session-token")?.value
// decode =>Next-Auth
const jwtRes =await decode({secret :process.env.NEXTAUTH_SECRET!,token:nextAuthToken})
// console.log("jwtRess",jwtRes);

if(jwtRes){
    return jwtRes.routeToken as string
}else{
    return null 
}
}