const Home = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to MERN Starter</h1>
      <p className="text-lg mb-4">
        This is a professional MERN stack starter template.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">React</h2>
          <p>Modern frontend with React and Vite</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">Node.js</h2>
          <p>Powerful backend with Express</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">MongoDB</h2>
          <p>Scalable database solution</p>
        </div>
      </div>
    </div>
  )
}

export default Home

