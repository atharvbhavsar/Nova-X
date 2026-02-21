import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white">
      <Head>
        <title>Nova-X University</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold">
          Welcome to <br />
          <span className="text-yellow-300">Nova-X University</span>
        </h1>

        <p className="mt-3 text-2xl">
          Blockchain-Verified Soulbound Degrees
        </p>

        <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
          <Link legacyBehavior href="/admin">
            <a className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 hover:bg-white focus:text-blue-600">
              <h3 className="text-2xl font-bold">University Admin &rarr;</h3>
              <p className="mt-4 text-xl">
                Mint and revoke degrees for your students.
              </p>
            </a>
          </Link>

          <Link legacyBehavior href="/student">
            <a className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 hover:bg-white focus:text-blue-600">
              <h3 className="text-2xl font-bold">Student Portal &rarr;</h3>
              <p className="mt-4 text-xl">
                View and share your verified credentials.
              </p>
            </a>
          </Link>

          <Link legacyBehavior href="/verify">
            <a className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-blue-600 hover:bg-white focus:text-blue-600">
              <h3 className="text-2xl font-bold">Employer Verification &rarr;</h3>
              <p className="mt-4 text-xl">
                Verify the authenticity of a degree instantly.
              </p>
            </a>
          </Link>
        </div>
      </main>
    </div>
  )
}