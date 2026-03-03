import React from 'react'

const Child = ({name}) => {
    console.log("child")
  return (
    <div>
        <p>{name}</p>
    </div>
  )
}

export default React.memo(Child)
// export default Child