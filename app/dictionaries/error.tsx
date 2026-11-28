'use client'

export default function ErrorPage({ error }: { error: Error }) {
    <div>
        <h2>Something went wrong!</h2>
        <p>{error?.message}</p>
    </div>
}