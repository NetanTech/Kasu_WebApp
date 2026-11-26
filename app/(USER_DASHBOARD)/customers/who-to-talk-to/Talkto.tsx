import React from 'react'
import { talktocustomers } from "./talkToCustomers.data"
import TalktoHighlight from "./TalktoHighlight"

const Talkto = () => {
  return (
    <div className="p-5 bg-white border border-grey-50 rounded-xl flex flex-col gap-5 w-full lg:col-span-3">
       <div className="flex flex-col gap-2">
        <div className="flex flex-col">
          <h2
            id="weekly-business-brief-heading"
            className="body-large-medium text-black"
          >
            Who to talk to
          </h2>
        </div>
      </div>

      <div className='flex w-full flex-col gap-3.75'>
        {
            talktocustomers.map((cus, id) => (
                <TalktoHighlight key={id} text={ cus.text } sub={ cus.sub } />
            ))
        }
      </div>
    </div>
  )
}

export default Talkto
