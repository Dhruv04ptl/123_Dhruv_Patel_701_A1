function taskOne() {
  return new Promise((resolve) => setTimeout(() => resolve('Task 1 complete'), 100));
}

function taskTwo(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data + ' -> Task 2 complete'), 100));
}

function taskThree(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data + ' -> Task 3 complete'), 100));
}

taskOne()
  .then(taskTwo)
  .then(taskThree)
  .then((result) => console.log(result))
  .catch((err) => console.log(err));
