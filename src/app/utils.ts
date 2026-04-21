//functions used of any place
import { decode } from 'next-auth/jwt';
import { cookies } from 'next/headers';



export async function decodAuthTokenUser() :Promise<string | null>
{
const cookie=await cookies()
const nextAuthToken=cookie.get("next-auth.session-token")?.value
// decode =>Next-Auth
const jwtRes =await decode({secret :process.env.NEXTAUTH_SECRET!,token:nextAuthToken})
// console.log("jwtRess",jwtRes);

if(jwtRes){
    return jwtRes.routeToken as string
}else{
    return null 
}
}