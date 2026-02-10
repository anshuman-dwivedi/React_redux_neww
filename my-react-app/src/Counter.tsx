import React from 'react'
import { increment, decrement, incrementByAmount } from './counterSlice'
import { useAppDispatch, useAppSelector } from './hook'
 
const Counter = () => {
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()
 
  return (
<div>
<h2>Count: {count}</h2>
 
      <button onClick={() => dispatch(increment())}>+</button>
<button onClick={() => dispatch(decrement())}>-</button>
<button onClick={() => dispatch(incrementByAmount(5))}>
        +5
</button>
</div>
  )
}
 
export default Counter