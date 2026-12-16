import React from 'react'
import Card from './Component/Card';

const App = () => {
  return (<>
   <div className="p-5">

      <Card title="Student Details">
        <p>Name: Princy</p>
        <p>Course: Full Stack Development</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

    </div>
  
  </>)
}

export default App