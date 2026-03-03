
import React from 'react'
const Useeffectchild = ({data}) => {
  return (
    <div>
       
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>Image</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>{
                        data.map((ele,index)=>{
                            return <tr key={index}>
                                <td>{ele.id}</td>
                                <td>{ele.description}</td>
                                <td><img src={ele.image} alt="" width="100"/></td>
                                <td><button>delete</button></td>
                            </tr>
                        })}
                    </tbody>
                </table>
    </div>
  )
}

export default Useeffectchild