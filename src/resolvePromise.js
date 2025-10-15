//simplifies understanding if loading, data or error
export function resolvePromise(prms, promiseState) {
  //Setting a clean slate
  promiseState.promise = prms;
  promiseState.data = null;
  promiseState.error = null;

  //if to counter race conditions
  function dataACB(data) {
    //Check if promise has changed and if we are working with right promise
    //so that it hasnt changed in background with new API call
    if (promiseState.promise === prms) {promiseState.data = data;}
  }
  //if to counter race conditions
  function errorACB(error) {
    if (promiseState.promise === prms) promiseState.error = error;
  }

  if (promiseState.promise !== null)
    promiseState.promise.then(dataACB).catch(errorACB);
}

export default resolvePromise;

//User types: pasta => API call (loading)
//User types: pizza = API call (displayed)
