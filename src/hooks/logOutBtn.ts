import React from 'react'
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';

export default function logoutbtn() {
    const navigate =useRouter()

    async function LogOut(){
    await signOut({redirect:false})
    navigate.push("/login")
}
  return LogOut;
}
