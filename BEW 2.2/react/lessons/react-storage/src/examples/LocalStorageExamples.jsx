const LocalStorageExample = () => {

    const fruitsArray = ["Apple", "Banana", "Coffee"]



  // Set item in local storage
  localStorage.setItem('username', 'JohnDoe');
  localStorage.setItem('age', 55);
  localStorage.setItem('isMalaysian', true)

  localStorage.setItem('fruits', JSON.stringify(fruitsArray))

  localStorage.removeItem('username')

  //Try to get a non-existent item
  const nonExistentItem = localStorage.getItem('nonExistentKey')

  // Get item from local storage
  const username = localStorage.getItem('username');
  const age = localStorage.getItem('age')
  const isMalaysian = localStorage.getItem('isMalaysian')
  const storedFruits = localStorage.getItem('fruits')

  const convertedIntoArrayFruits = JSON.parse(storedFruits)
  console.log(storedFruits)
  console.log(convertedIntoArrayFruits)

  localStorage.clear

  return (
    <ul>
        <li>
            {convertedIntoArrayFruits.map((fruit, index) =>(
                <li key={index}>{fruit}</li>
            ))}
        </li>
    </ul>
  )

  if (username == null){
    //logik goes here
  }


  return(
    <div>
        <p>Username: {username}</p>
        <p>Age: {age}</p>
        <p>Non Existent Item: {typeof(nonExistentItem)}</p>
        <p>Is Malaysian: {isMalaysian}</p>
    </div>
  ) 
};

export default LocalStorageExample;