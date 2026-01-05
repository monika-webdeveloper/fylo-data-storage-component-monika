const BottomContainer = () => {
  return (
    <article className='flex flex-col md:w-135 lg:relative lg:self-end'>
      <div className='flex flex-col bg-blue-850 px-8 py-10 rounded-xl gap-4'>
        <p className=' text-blue-200 text-sm font-bold leading-[115%] font-display text-center md:text-left'>
          You've used <span>815</span> of your storage
        </p>
        <div className='bg-blue-900 h-5 rounded-full relative p-0.5'>
          <div className='relative gradient-pink w-[80%] rounded-full h-4'>
            <div className='absolute w-3 h-3 bg-white rounded-full right-1 top-0.5'></div>
          </div>
        </div>
        <div className='flex justify-between text-blue-200 text-xs font-extrabold font-display'>
          <p>0 GB</p>
          <p>1000 GB</p>
        </div>
      </div>
      <div className='flex bg-white self-center justify-center gap-2 items-center px-4 rounded-lg font-display w-44.75 h-18 -mt-8 lg:absolute lg:right-8 lg:bottom-32 bg-gray-100 lg:rounded-t-lg lg:rounded-bl-lg lg:rounded-br-none'>
        <p className='text-blue-950 text-[40px] font-bold'>185</p>
        <p className='text-xs font-bold leading-[115%] tracking-[1px] text-blue-600'>
          GB LEFT
        </p>
        <div
          className='w-[22.66px] h-[22.66px] bg-white z-10 absolute -bottom-5.75 right-0
            [clip-path:polygon(100%_0,0_0,100%_100%)]'
        ></div>
      </div>
    </article>
  );
};
export default BottomContainer;
