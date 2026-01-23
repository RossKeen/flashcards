'use client'

export function Button() {
	const doSomething = async () => {
		//this doesn't work due to CORS issues, but that might not be an issue when we are using our own API gateway
		const test = await fetch('https://jsonplaceholder.typicode.com/todos')

		console.log({test})
	}

	return <button onClick={doSomething}>Do it</button>
}