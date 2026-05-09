import Link from 'next/link'


export default function Logo() {
  return (
    <Link href='/'>
        <div className='text-4xl font-serif'>
            The <span className='text-yellow-200'>Logo</span>
        </div>
    </Link>
  )
}
