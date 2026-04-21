import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server'
import  React  from 'react';

export default async function proxy( req :NextRequest) {
//authenticated ?
//login ?

const authUser = await getToken({req,secret:process.env.NEXTAUTH_SECRET})
// console.log("authUserrrrr",authUser);

if(!!authUser){
  return NextResponse.next();
}



return NextResponse.redirect(`${process.env.NEXTAUTH_URL}login`);
}

export const config={
  matcher :['/cart', '/profile']
}