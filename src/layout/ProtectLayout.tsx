import { Outlet } from 'react-router'

export default function ProtectLayout({allowed_access}:{allowed_access:string[]}) {
    var role = localStorage.getItem('role')
    console.log(allowed_access,role)
  return (
      <Outlet></Outlet>
  )
}
