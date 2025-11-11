const url1 = 'https://jsonplaceholder.typicode.com/todos/1';

const getTodoos = async  url1 =>{
  const response = await fetch(url1);
  if(response.status === 200){
    const data = await  response.json()
    return data
  }else{
    throw new Error('not found...')
  }
}

getTodoos(url1)
.then( data => console.log(data))
.catch(Error => console.log(Error)
)