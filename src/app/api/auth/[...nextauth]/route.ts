import NextAuth, { DefaultSession, NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from 'jwt-decode'

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      routeToken?: string
    } & DefaultSession["user"]
  }

  interface User {
    id: string
    CredentialsTkn?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    routeToken?: string
  }
}
export const nextAuthConfig :NextAuthOptions ={

    providers :[
        Credentials({
            name :"Fresh Cart",
            credentials:{
                email:{},
                password:{},
            },
            authorize :async function(objform){
                const respo = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                    method :"POST",
                    body :JSON.stringify(objform),
                    headers :{'content-type':'application/json'}
                })
                const finalrespo =await respo.json();
                // console.log("finalresponnnn",finalrespo);
                
                if(respo.ok){
                    const {name,email}=finalrespo.user

                  const data : {id :string} = jwtDecode(finalrespo.token)
                    return {
                        name,
                        email,
                        id:data.id,
                        CredentialsTkn :finalrespo.token
                    }
                }
                return null;
            }
        }),
    ],

    callbacks :{


        jwt(params) {
            if(params.user){
                params.token.routeToken =params.user.CredentialsTkn 
                params.token.id =params.user.id
            }
            // console.log("paramsssss",params);
            return params.token
        },
        session:function(params){


            params.session.user.id=params.token.id

            console.log("paramsssesion",params);
            


            return params.session
        }
    },
    jwt :{
        maxAge:60*60*24*3
    },

    pages : {
        signIn:"/login",
    }
}

const routeHandler =NextAuth(nextAuthConfig);
export {routeHandler as GET,routeHandler as POST}