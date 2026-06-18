
function Card({title, image}) {
  return (
    <div>
      <div className='bg-gray-900 mx-auto flex-shrink-0 p-3 group md:w-[400px] w-[90%] shadow-lg transition-all duration-300 cursor-pointer shadow-black rounded-md hover:shadow-cyan-300 flex justify-center items-center relative md:h-[170px] h-[160px] overflow-hidden text-center'>
        <h1 className='bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-white text-3xl font-bold w-[300px]'>{title}</h1>
        <div className='w-[400px] h-[100%] flex justify-center items-center group-hover:translate-y-0 transform transition-all duration-300 translate-y-full bg-gradient-to-t from-cyan-300/10 backdrop-blur to-black/10 absolute bottom-0'>
        <img className='md:h-[80%] h-[60%]' src={image} alt={title} loading="lazy" />
        </div>
      </div>
    </div>
  )
}

export default Card