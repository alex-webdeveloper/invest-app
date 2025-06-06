'use client'
 
import { useRouter } from 'next/navigation';

export default function ButtonBack({
  callbackUrl,
}: { callbackUrl: string }) {
  const router = useRouter();
  console.log(callbackUrl, 'url')
  return (
    <button type="button" onClick={() => router.push(callbackUrl.includes('/analytics') ? '/' : callbackUrl)}
      className="cursor-pointer rounded-md bg-emerald-500 border text-black text-xs px-2 py-1 hover:bg-emerald-300">
      назад
    </button>
  )
}