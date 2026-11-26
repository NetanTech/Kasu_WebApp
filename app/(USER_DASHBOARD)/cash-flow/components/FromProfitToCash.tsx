import React from 'react'

const FromProfitToCash = () => {
  return (
    <div className="p-6 bg-[#f9f9f9] border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-2">
      <p className='body-large-medium text-black'>From profit to cash</p>

      <div className='flex flex-col w-full gap-6'>
        <div className='flex items-center justify-between w-full '>
            <p className='text-grey-300 body-medium-regular'>Estimated net profit</p>

            <p className='text-error-500 body-large-medium'>−₦419,200</p>
        </div>
        <div className='flex items-center justify-between w-full '>
            <p className='text-grey-300 body-medium-regular'>Sales not yet paid</p>

            <p className='text-error-500 body-large-medium'>−₦419,200</p>
        </div>
        <div className='flex items-center justify-between w-full '>
            <p className='text-grey-300 body-medium-regular'>Personal expenses</p>

            <p className='text-error-500 body-large-medium'>−₦419,200</p>
        </div>
        <div className='flex items-center justify-between w-full '>
            <p className='text-grey-300 body-medium-regular'>Owner withdrawals</p>

            <p className='text-error-500 body-large-medium'>−₦419,200</p>
        </div>
        <div className='flex items-center justify-between w-full '>
            <p className='text-grey-900 body-medium-semibold'>Net cash movement</p>

            <p className='text-error-500 body-large-medium'>−₦419,200</p>
        </div>
      </div>
    </div>
  )
}

export default FromProfitToCash
