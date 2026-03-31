import { loadingSliceDefinition } from "./loadingSlice.ts";

function testLoadingSlice(){
  const fakeState = { value:  {loading: true} };
  loadingSliceDefinition.reducers.loadingStarted(fakeState);
  if   (fakeState.value.completed){
    throw new Error('it failed');
  }else {
    console.log('The loadingStarted reducer works');
  }
}

testLoadingSlice();