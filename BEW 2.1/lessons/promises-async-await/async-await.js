//Wut is async await?
//Syntactic sugar over promises -> Basically it makes promises easier
//No new functionality, just simpler usages

async function asyncFunction() {
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => {
        resolve("Promise Resolved")
    }, 2000)
    })

    let promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
        resolve("Promise2 Resolved")
    }, 1000)
    })

    // The await keyword waits for the promise to be resolved
    try{

        let result2 = await promise2
        console.log(result2)

        let result = await promise //essentially acts like a .then
        console.log(result)//Promise resolved
                                     
        let combinedPromise = await Promise.all ([promise, promise2])
        console.log(combinedPromise)  //damn.
    } catch (error){
        console.log("Error:", error)
    }
}

asyncFunction()