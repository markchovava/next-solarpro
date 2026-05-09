import Link from 'next/link'


export default function Logo2() {
  return (
    <Link href='/'>
        <div className='text-4xl font-serif text-green-800'>
            The <span className='text-yellow-400'>Logo</span>
        </div>
    </Link>
  )
}
