const SessionStorageExample = () => {

    const fruitsArray = ["Apple", "Banana", "Coffee"]



  // Set item in local storage
  sessionStorage.setItem('username', 'JohnDoe');
  sessionStorage.setItem('age', 55);
  sessionStorage.setItem('isMalaysian', true)

  sessionStorage.setItem('fruits', JSON.stringify(fruitsArray))

  sessionStorage.removeItem('username')

  //Try to get a non-existent item
  const nonExistentItem = sessionStorage.getItem('nonExistentKey')

  // Get item from local storage
  const username = sessionStorage.getItem('username');
  const age = sessionStorage.getItem('age')
  const isMalaysian = sessionStorage.getItem('isMalaysian')
  const storedFruits = sessionStorage.getItem('fruits')

  const convertedIntoArrayFruits = JSON.parse(storedFruits)
  console.log(storedFruits)
  console.log(convertedIntoArrayFruits)

  sessionStorage.clear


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

export default SessionStorageExample;